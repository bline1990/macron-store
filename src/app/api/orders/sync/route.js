// src/app/api/orders/sync/route.js
import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/_lib/supabase/server";

function pickWooEnv(market) {
  const m = String(market || "shop").toLowerCase();
  if (m === "gf") {
    return {
      BASE: (process.env.WOO_GF_BASE_URL || "").replace(/\/$/, ""),
      CK: process.env.WOO_GF_CONSUMER_KEY,
      CS: process.env.WOO_GF_CONSUMER_SECRET,
    };
  }
  return {
    BASE: (process.env.WOO_BASE_URL || "").replace(/\/$/, ""),
    CK: process.env.WOO_CONSUMER_KEY,
    CS: process.env.WOO_CONSUMER_SECRET,
  };
}

async function wooFetch({ BASE, CK, CS }, path) {
  const u = new URL(`${BASE}${path}`);
  u.searchParams.set("consumer_key", CK);
  u.searchParams.set("consumer_secret", CS);

  const res = await fetch(u.toString(), {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = text;
  }

  if (!res.ok) return { ok: false, status: res.status, json };
  return { ok: true, json };
}

function toNum(v) {
  const n = Number(String(v ?? "").replace(",", "."));
  return Number.isFinite(n) ? n : 0;
}

function mapPaymentStatus(wooStatus) {
  const s = String(wooStatus || "").toLowerCase();
  if (s === "processing" || s === "completed") return "paid";
  if (s === "failed" || s === "cancelled" || s === "refunded") return "failed";
  if (s === "on-hold" || s === "pending") return "pending";
  return "pending";
}

function pickSizeFromMeta(metaData = []) {
  const m = Array.isArray(metaData) ? metaData : [];
  const size =
    m.find((x) => String(x?.key || "").toLowerCase() === "size")?.value ?? "";
  return String(size || "");
}

export async function POST(req) {
  try {
    const supabase = await createSupabaseServer();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth?.user) {
      return NextResponse.json(
        { ok: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    const { orderId } = await req.json();
    if (!orderId) {
      return NextResponse.json(
        { ok: false, error: "Missing orderId" },
        { status: 400 },
      );
    }

    // 1) order iz Supabase
    const { data: order, error } = await supabase
      .from("orders")
      .select("id, user_id, woo_order_id, currency, market")
      .eq("id", orderId)
      .eq("user_id", auth.user.id)
      .single();

    if (error || !order) {
      return NextResponse.json(
        { ok: false, error: "Order not found" },
        { status: 404 },
      );
    }

    if (!order.woo_order_id) {
      return NextResponse.json(
        { ok: false, error: "Missing woo_order_id" },
        { status: 400 },
      );
    }

    const env = pickWooEnv(order.market);
    if (!env.BASE || !env.CK || !env.CS) {
      return NextResponse.json(
        {
          ok: false,
          error: "Missing Woo envs for market",
          market: order.market,
        },
        { status: 500 },
      );
    }

    // 2) povuci Woo order (v3)
    const wr = await wooFetch(
      env,
      `/wp-json/wc/v3/orders/${encodeURIComponent(order.woo_order_id)}`,
    );
    if (!wr.ok) {
      return NextResponse.json(
        { ok: false, error: "Woo fetch failed", details: wr.json },
        { status: 500 },
      );
    }

    const w = wr.json;

    const subtotal = toNum(w?.subtotal);
    const total = toNum(w?.total);
    const shipping_total = toNum(w?.shipping_total);
    const tax_total = toNum(w?.total_tax);

    const woo_status = String(w?.status || "pending");
    const payment_status = mapPaymentStatus(woo_status);
    const payment_ref = w?.transaction_id || null;

    // 3) update orders
    await supabase
      .from("orders")
      .update({
        status: woo_status,
        payment_status,
        payment_provider:
          String(order.market || "shop") === "gf" ? "monri_gf" : "monri",
        payment_ref,
        currency: w?.currency || order.currency || "EUR",
        subtotal,
        total,
        shipping_total,
        tax_total,
        updated_at: new Date().toISOString(),
        billing: w?.billing || null,
        shipping: w?.shipping || null,
      })
      .eq("id", orderId)
      .eq("user_id", auth.user.id);

    // 4) sync items
    const lineItems = Array.isArray(w?.line_items) ? w.line_items : [];
    await supabase.from("order_items").delete().eq("order_id", orderId);

    if (lineItems.length) {
      const rows = lineItems.map((li) => {
        const qty = Math.max(1, Number(li?.quantity || 1));
        const line_total = toNum(li?.total);
        const subtotal_line = toNum(li?.subtotal);

        const unit_price =
          toNum(li?.price) > 0
            ? toNum(li?.price)
            : subtotal_line > 0
              ? subtotal_line / qty
              : 0;

        return {
          order_id: orderId,
          product_id: Number(li?.product_id || 0) || null,
          variation_id: li?.variation_id ? String(li.variation_id) : "",
          product_name: String(li?.name || ""),
          size: pickSizeFromMeta(li?.meta_data),
          qty,
          unit_price,
          line_total: line_total || 0,
          sku: String(li?.sku || ""),
          image: "",
          meta: li?.meta_data || null,
          woo_line_item_id: Number(li?.id || 0) || null,
        };
      });

      const ins = await supabase.from("order_items").insert(rows);
      if (ins?.error) {
        return NextResponse.json({
          ok: true,
          payment_status,
          woo_status,
          warning: "Order updated, but order_items insert failed",
          details: ins.error.message,
        });
      }
    }

    return NextResponse.json({
      ok: true,
      payment_status,
      woo_status,
      items_count: lineItems.length,
    });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: e?.message || "Server error" },
      { status: 500 },
    );
  }
}
