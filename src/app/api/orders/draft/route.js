// app/api/orders/draft/route.js
import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/_lib/supabase/server";

const BASE = (process.env.WOO_BASE_URL || "").replace(/\/$/, "");
const CK = process.env.WOO_CONSUMER_KEY;
const CS = process.env.WOO_CONSUMER_SECRET;

async function woo(path, { method = "GET", body } = {}) {
  const u = new URL(`${BASE}${path}`);
  u.searchParams.set("consumer_key", CK);
  u.searchParams.set("consumer_secret", CS);

  const res = await fetch(u.toString(), {
    method,
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: body ? JSON.stringify(body) : undefined,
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

function s(v) {
  return String(v || "").trim();
}

function pickFullName(profile) {
  const fn = s(profile?.full_name);
  if (!fn) return { first: "", last: "" };
  const parts = fn.split(" ").filter(Boolean);
  return { first: parts[0] || "", last: parts.slice(1).join(" ") || "" };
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
    const cartItems = body?.cartItems || [];
    const lang = body?.lang || "hr";
    const customer_type = body?.customer_type === "b2b" ? "b2b" : "b2c";

    const billing = body?.billing || {};
    const shipping = body?.shipping || {};

    if (!BASE || !CK || !CS) {
      return NextResponse.json(
        { ok: false, error: "Missing Woo envs" },
        { status: 500 },
      );
    }
    if (!cartItems.length) {
      return NextResponse.json(
        { ok: false, error: "Cart empty" },
        { status: 400 },
      );
    }

    // 0) uzmi profil (discount + customer data)
    const { data: profile } = await supabase
      .from("profiles")
      .select("discount_rate, full_name, phone, company_name, vat_id, email")
      .eq("id", auth.user.id)
      .single();

    const discountRate = toNum(profile?.discount_rate || 0);

    // fallbackovi
    const nm = pickFullName(profile);
    const billing_email =
      s(billing?.email) || s(profile?.email) || s(auth.user.email);

    // minimalna server-validacija (da Monri ne pukne)
    const required = [
      ["billing.first_name", s(billing?.first_name) || nm.first],
      ["billing.last_name", s(billing?.last_name) || nm.last],
      ["billing.email", billing_email],
      ["billing.phone", s(billing?.phone) || s(profile?.phone)],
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

    if (customer_type === "b2b") {
      const company = s(billing?.company) || s(profile?.company_name);
      const vat = s(billing?.vat_id) || s(profile?.vat_id);
      if (!company)
        return NextResponse.json(
          { ok: false, error: "Missing billing.company (B2B)" },
          { status: 400 },
        );
      if (!vat)
        return NextResponse.json(
          { ok: false, error: "Missing billing.vat_id (B2B)" },
          { status: 400 },
        );
    }

    // 1) server-validacija cijena iz Woo (UI ne može fejkati totals)
    const ids = cartItems.map((x) => Number(x.productId)).filter(Boolean);
    const productsRes = await woo(
      `/wp-json/wc/v3/products?per_page=100&include=${ids.join(",")}`,
    );
    if (!productsRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "Woo price fetch failed",
          details: productsRes.json,
        },
        { status: 500 },
      );
    }

    const byId = new Map(
      (productsRes.json || []).map((p) => [Number(p.id), p]),
    );
    let subtotal = 0;

    for (const it of cartItems) {
      const pid = Number(it.productId);
      const qty = Math.max(1, Number(it.qty || 1));
      const p = byId.get(pid);
      if (!p) {
        return NextResponse.json(
          { ok: false, error: `Product not found in Woo: ${pid}` },
          { status: 400 },
        );
      }
      const price = toNum(p?.on_sale ? p?.sale_price || p?.price : p?.price);
      subtotal += price * qty;
    }

    const discountTotal = subtotal * discountRate;
    const total = Math.max(0, subtotal - discountTotal);

    // 2) kreiraj Supabase order (pending)
    const { data: sbOrder, error: sbErr } = await supabase
      .from("orders")
      .insert({
        user_id: auth.user.id,
        status: "pending",
        payment_status: "pending",
        payment_provider: "monri",
        currency: "EUR",
        subtotal,
        discount_rate: discountRate,
        discount_total: discountTotal,
        total,
        customer_email: billing_email,
        customer_full_name:
          `${s(billing?.first_name) || nm.first} ${s(billing?.last_name) || nm.last}`.trim(),
        customer_phone: s(billing?.phone) || s(profile?.phone) || null,
        customer_company_name:
          s(billing?.company) || s(profile?.company_name) || null,
        customer_vat_id: s(billing?.vat_id) || s(profile?.vat_id) || null,
        customer_type,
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

    // ✅ DODANO: spremanje order_items u Supabase
    const orderItems = [];

    for (const it of cartItems) {
      const pid = Number(it.productId);
      const qty = Math.max(1, Number(it.qty || 1));
      const p = byId.get(pid);

      const unit_price = toNum(
        p?.on_sale ? p?.sale_price || p?.price : p?.price,
      );

      const line_total = unit_price * qty;

      orderItems.push({
        order_id: sbOrderId,
        product_id: pid,
        product_name: String(p?.name || ""),
        qty,
        unit_price,
        line_total,
        size: it.size ? String(it.size) : null,
        sku: p?.sku || null,
        image: p?.images?.[0]?.src || null,
        meta: {
          variation: it.variation_id || null,
        },
      });
    }

    const { error: itemsErr } = await supabase
      .from("order_items")
      .insert(orderItems);

    if (itemsErr) {
      // rollback order ako itemi ne prođu
      await supabase.from("orders").delete().eq("id", sbOrderId);

      return NextResponse.json(
        {
          ok: false,
          error: "Failed to insert order items",
          details: itemsErr.message,
        },
        { status: 500 },
      );
    }

    // 3) kreiraj Woo order (pending) + veži sb uuid
    const wooBilling = {
      first_name: s(billing?.first_name) || nm.first,
      last_name: s(billing?.last_name) || nm.last,
      email: billing_email,
      phone: s(billing?.phone) || s(profile?.phone),
      company: s(billing?.company) || s(profile?.company_name) || "",
      address_1: s(billing?.address_1),
      address_2: s(billing?.address_2),
      city: s(billing?.city),
      postcode: s(billing?.postcode),
      country: s(billing?.country) || "HR",
    };

    const wooShipping = {
      first_name: s(shipping?.first_name) || wooBilling.first_name,
      last_name: s(shipping?.last_name) || wooBilling.last_name,
      company: s(shipping?.company) || wooBilling.company || "",
      address_1: s(shipping?.address_1) || wooBilling.address_1,
      address_2: s(shipping?.address_2) || wooBilling.address_2,
      city: s(shipping?.city) || wooBilling.city,
      postcode: s(shipping?.postcode) || wooBilling.postcode,
      country: s(shipping?.country) || wooBilling.country,
    };

    const fee_lines =
      discountTotal > 0
        ? [
            {
              name: `Discount(${Math.round(discountRate * 100)}%)`,
              total: (-discountTotal).toFixed(2), // ✅ negativno
              tax_status: "none",
            },
          ]
        : [];

    const orderPayload = {
      status: "pending",
      currency: "EUR",
      payment_method: "monri",
      payment_method_title: "Monri",
      set_paid: false,

      billing: wooBilling,
      shipping: wooShipping,
      fee_lines,

      meta_data: [
        { key: "_sb_order_id", value: sbOrderId },
        { key: "_next_lang", value: lang },
        { key: "_supabase_user_id", value: auth.user.id },
        { key: "_customer_type", value: customer_type },
        // VAT/OIB za fiskalizaciju (plugin često čita meta ili company polje)
        {
          key: "_billing_vat_id",
          value: s(billing?.vat_id) || s(profile?.vat_id) || "",
        },
        { key: "_discount_rate", value: String(discountRate) },
      ],

      line_items: cartItems.map((it) => ({
        product_id: Number(it.productId),
        quantity: Math.max(1, Number(it.qty || 1)),
        meta_data: it.size ? [{ key: "size", value: String(it.size) }] : [],
      })),
    };

    const created = await woo("/wp-json/wc/v3/orders", {
      method: "POST",
      body: orderPayload,
    });
    if (!created.ok) {
      await supabase.from("orders").delete().eq("id", sbOrderId);
      return NextResponse.json(
        { ok: false, error: "Woo order create failed", details: created.json },
        { status: 500 },
      );
    }

    const wooOrderId = created.json?.id;
    const orderKey = created.json?.order_key;

    if (!wooOrderId || !orderKey) {
      await supabase.from("orders").delete().eq("id", sbOrderId);
      return NextResponse.json(
        { ok: false, error: "Woo missing id/key" },
        { status: 500 },
      );
    }

    const payment_url = `${BASE}/checkout/order-pay/${wooOrderId}/?pay_for_order=true&key=${encodeURIComponent(orderKey)}`;

    // 4) update Supabase s Woo ref + payment_url
    await supabase
      .from("orders")
      .update({
        woo_order_id: String(wooOrderId),
        payment_url,
        updated_at: new Date().toiOString?.()
          ? new Date().toISOString()
          : new Date().toISOString(),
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
