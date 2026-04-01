// src/app/api/gf/orders/draft/route.js
import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/_lib/supabase/server";
import { gfBaseUrl, gfWoo } from "@/_lib/gf/gfWoo";

function s(v) {
  return String(v || "").trim();
}
function toNum(v) {
  const n = Number(String(v ?? "").replace(",", "."));
  return Number.isFinite(n) ? n : 0;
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

    const body = await req.json();
    const lang = s(body?.lang) || "hr";
    const cartItems = Array.isArray(body?.cartItems) ? body.cartItems : [];
    const billing = body?.billing || {};
    const shipping = body?.shipping || {};

    if (!cartItems.length) {
      return NextResponse.json(
        { ok: false, error: "GF cart empty" },
        { status: 400 },
      );
    }

    // minimal buyer validation (Monri buyer_details)
    const required = [
      ["billing.first_name", s(billing?.first_name)],
      ["billing.last_name", s(billing?.last_name)],
      ["billing.email", s(billing?.email)],
      ["billing.phone", s(billing?.phone)],
      ["billing.address_1", s(billing?.address_1)],
      ["billing.city", s(billing?.city)],
      ["billing.postcode", s(billing?.postcode)],
      ["billing.country", s(billing?.country) || "HR"],
    ];
    for (const [k, v] of required) {
      if (!v)
        return NextResponse.json(
          { ok: false, error: `Missing ${k}` },
          { status: 400 },
        );
    }

    // 1) Server-validacija cijena iz GF Woo
    const ids = cartItems.map((x) => Number(x.productId)).filter(Boolean);
    const pr = await gfWoo(
      `/wp-json/wc/v3/products?per_page=100&include=${ids.join(",")}&status=publish`,
    );
    if (!pr.ok) {
      return NextResponse.json(
        { ok: false, error: "GF Woo price fetch failed", details: pr.json },
        { status: 500 },
      );
    }

    const byId = new Map((pr.json || []).map((p) => [Number(p.id), p]));
    let subtotal = 0;

    for (const it of cartItems) {
      const pid = Number(it.productId);
      const qty = Math.max(1, Number(it.qty || 1));
      const p = byId.get(pid);
      if (!p)
        return NextResponse.json(
          { ok: false, error: ` GF product not found: ${pid}` },
          { status: 400 },
        );

      const price = toNum(p?.on_sale ? p?.sale_price || p?.price : p?.price);
      subtotal += price * qty;
    }

    // GF merch = B2C, bez popusta
    const discountRate = 0;
    const discountTotal = 0;
    const total = Math.max(0, subtotal - discountTotal);

    // 2) Supabase order (market gf)
    const { data: sbOrder, error: sbErr } = await supabase
      .from("orders")
      .insert({
        user_id: auth.user.id,
        market: "gf",
        status: "pending",
        payment_status: "pending",
        payment_provider: "monri_gf",
        currency: "EUR",
        subtotal,
        discount_rate: discountRate,
        discount_total: discountTotal,
        total,
        customer_email: s(billing?.email),
        customer_full_name:
          `${s(billing?.first_name)} ${s(billing?.last_name)}`.trim(),
        customer_phone: s(billing?.phone) || null,
        customer_type: "b2c",
        billing,
        shipping,
      })
      .select("id")
      .single();

    if (sbErr || !sbOrder?.id) {
      return NextResponse.json(
        { ok: false, error: "Supabase insert failed", details: sbErr?.message },
        { status: 500 },
      );
    }

    const sbOrderId = sbOrder.id;

    // 3) Kreiraj GF Woo order
    const orderPayload = {
      status: "pending",
      currency: "EUR",
      payment_method: "monri",
      payment_method_title: "Monri",
      set_paid: false,
      billing: {
        first_name: s(billing?.first_name),
        last_name: s(billing?.last_name),
        email: s(billing?.email),
        phone: s(billing?.phone),
        address_1: s(billing?.address_1),
        address_2: s(billing?.address_2),
        city: s(billing?.city),
        postcode: s(billing?.postcode),
        country: s(billing?.country) || "HR",
      },
      shipping: {
        first_name: s(shipping?.first_name) || s(billing?.first_name),
        last_name: s(shipping?.last_name) || s(billing?.last_name),
        address_1: s(shipping?.address_1) || s(billing?.address_1),
        address_2: s(shipping?.address_2) || s(billing?.address_2),
        city: s(shipping?.city) || s(billing?.city),
        postcode: s(shipping?.postcode) || s(billing?.postcode),
        country: s(shipping?.country) || s(billing?.country) || "HR",
      },
      meta_data: [
        { key: "_sb_order_id", value: sbOrderId },
        { key: "_next_lang", value: lang },
        { key: "_supabase_user_id", value: auth.user.id },
        { key: "_market", value: "gf" },
      ],
      line_items: cartItems.map((it) => ({
        product_id: Number(it.productId),
        quantity: Math.max(1, Number(it.qty || 1)),
        meta_data: it.size ? [{ key: "size", value: String(it.size) }] : [],
      })),
    };

    const created = await gfWoo("/wp-json/wc/v3/orders", {
      method: "POST",
      body: orderPayload,
    });
    if (!created.ok) {
      await supabase.from("orders").delete().eq("id", sbOrderId);
      return NextResponse.json(
        {
          ok: false,
          error: "GF Woo order create failed",
          details: created.json,
        },
        { status: 500 },
      );
    }

    const wooOrderId = created.json?.id;
    const orderKey = created.json?.order_key;
    if (!wooOrderId || !orderKey) {
      await supabase.from("orders").delete().eq("id", sbOrderId);
      return NextResponse.json(
        { ok: false, error: "GF Woo missing id/key" },
        { status: 500 },
      );
    }

    const payment_url = `${gfBaseUrl()}/checkout/order-pay/${wooOrderId}/?pay_for_order=true&key=${encodeURIComponent(orderKey)}`;

    await supabase
      .from("orders")
      .update({
        woo_order_id: String(wooOrderId),
        payment_url,
        updated_at: new Date().toISOString(),
      })
      .eq("id", sbOrderId);

    return NextResponse.json({ ok: true, orderId: sbOrderId, payment_url });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: e?.message || "Server error" },
      { status: 500 },
    );
  }
}
