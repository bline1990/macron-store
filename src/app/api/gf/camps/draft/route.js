// src/app/api/gf/camps/draft/route.js
import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/_lib/supabase/server";

// ✅ GF (druga firma / drugi WP)
const GF_BASE = (process.env.WOO_GF_BASE_URL || "").replace(/\/$/, "");
const GF_CK = process.env.WOO_GF_CONSUMER_KEY;
const GF_CS = process.env.WOO_GF_CONSUMER_SECRET;

// ✅ Woo product ID koji predstavlja "Camp 2025 (230€)" u GF Woo
const GF_CAMP_PRODUCT_ID = Number(process.env.GF_CAMP_PRODUCT_ID || 0);

async function wooGF(path, { method = "GET", body } = {}) {
  const u = new URL(`${GF_BASE}${path}`);
  u.searchParams.set("consumer_key", GF_CK);
  u.searchParams.set("consumer_secret", GF_CS);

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

function s(v) {
  return String(v || "").trim();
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

    if (!GF_BASE || !GF_CK || !GF_CS) {
      return NextResponse.json(
        { ok: false, error: "Missing GF Woo envs" },
        { status: 500 },
      );
    }
    if (!GF_CAMP_PRODUCT_ID) {
      return NextResponse.json(
        { ok: false, error: "Missing GF_CAMP_PRODUCT_ID" },
        { status: 500 },
      );
    }

    const body = await req.json();
    const lang = s(body?.lang) || "hr";

    // form fields
    const parent_name = s(body?.parent_name);
    const phone = s(body?.phone);
    const email = s(body?.email);
    const child_name = s(body?.child_name);
    const age = s(body?.age);
    const note = s(body?.note);

    // minimalna validacija (Monri zna tražit buyer details)
    if (!parent_name)
      return NextResponse.json(
        { ok: false, error: "Missing parent_name" },
        { status: 400 },
      );
    if (!phone)
      return NextResponse.json(
        { ok: false, error: "Missing phone" },
        { status: 400 },
      );
    if (!email)
      return NextResponse.json(
        { ok: false, error: "Missing email" },
        { status: 400 },
      );
    if (!child_name)
      return NextResponse.json(
        { ok: false, error: "Missing child_name" },
        { status: 400 },
      );
    if (!age)
      return NextResponse.json(
        { ok: false, error: "Missing age" },
        { status: 400 },
      );

    // 1) Snimi prijavu u Supabase
    const { data: signup, error: signupErr } = await supabase
      .from("camp_signups")
      .insert({
        user_id: auth.user.id,
        lang,
        parent_name,
        phone,
        email,
        child_name,
        age,
        note: note || null,
      })
      .select("id")
      .single();

    if (signupErr || !signup?.id) {
      return NextResponse.json(
        {
          ok: false,
          error: "Camp signup insert failed",
          details: signupErr?.message,
        },
        { status: 500 },
      );
    }

    // 2) Kreiraj order u tvojoj postojeće "orders" tablici (da ga vidiš u My Account)
    // ✅ market='gf' da ga razlikuješ od shop narudžbi
    const { data: sbOrder, error: sbErr } = await supabase
      .from("orders")
      .insert({
        user_id: auth.user.id,
        market: "gf",
        status: "pending",
        payment_status: "pending",
        payment_provider: "monri_gf",
        currency: "EUR",
        subtotal: 0,
        discount_rate: 0,
        discount_total: 0,
        total: 0,
        customer_email: email,
        customer_full_name: parent_name,
        customer_phone: phone,
        billing: {
          full_name: parent_name,
          email,
          phone,
        },
        shipping: null,
        payment_ref: null,
        // ✅ možeš u meta polju držat signupId kroz payment_ref ili billing/meta
        // ovdje najlakše: billing.note
      })
      .select("id")
      .single();

    if (sbErr || !sbOrder?.id) {
      return NextResponse.json(
        {
          ok: false,
          error: "Supabase orders insert failed",
          details: sbErr?.message,
        },
        { status: 500 },
      );
    }

    const sbOrderId = sbOrder.id;

    // 3) Kreiraj GF Woo order (Monri plugin radi na GF checkoutu)
    const orderPayload = {
      status: "pending",
      currency: "EUR",
      payment_method: "monri", // na GF WP mora biti isti slug kao u Monri pluginu
      payment_method_title: "Monri",
      set_paid: false,

      // ✅ Monri buyer details (minimalno)
      billing: {
        first_name: parent_name.split(" ")[0] || parent_name,
        last_name: parent_name.split(" ").slice(1).join(" ") || "-",
        email,
        phone,
        country: "HR",
        address_1: "Camp signup",
        city: "Zagreb",
        postcode: "10000",
      },

      meta_data: [
        { key: "_sb_order_id", value: sbOrderId },
        { key: "_next_lang", value: lang },
        { key: "_supabase_user_id", value: auth.user.id },
        { key: "_camp_signup_id", value: signup.id },
        { key: "_market", value: "gf" },
        { key: "_child_name", value: child_name },
        { key: "_child_age", value: age },
      ],

      line_items: [
        {
          product_id: GF_CAMP_PRODUCT_ID,
          quantity: 1,
          meta_data: [
            { key: "child_name", value: child_name },
            { key: "age", value: age },
          ],
        },
      ],
    };

    const created = await wooGF("/wp-json/wc/v3/orders", {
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

    const payment_url = `${GF_BASE}/checkout/order-pay/${wooOrderId}/?pay_for_order=true&key=${encodeURIComponent(orderKey)}`;

    // 4) update Supabase order s woo ref + url
    await supabase
      .from("orders")
      .update({
        woo_order_id: String(wooOrderId),
        payment_url,
        updated_at: new Date().toISOString(),
        // totals će sync pokupit iz Woo nakon plaćanja
      })
      .eq("id", sbOrderId);

    return NextResponse.json({
      ok: true,
      signupId: signup.id,
      orderId: sbOrderId,
      payment_url,
    });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: e?.message || "Server error" },
      { status: 500 },
    );
  }
}
