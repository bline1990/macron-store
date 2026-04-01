// src/app/api/products/related/route.js
import { NextResponse } from "next/server";

const BASE = (process.env.WOO_BASE_URL || "").replace(/\/$/, "");

async function storeFetch(path) {
  const res = await fetch(`${BASE}${path}`, {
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

  if (!res.ok) {
    throw new Error(
      `Woo Store API ${res.status}: ${typeof json === "string" ? json : JSON.stringify(json)}`,
    );
  }

  return json;
}

export async function POST(req) {
  try {
    console.log("[RELATED] hit");

    if (!BASE) {
      return NextResponse.json(
        { ok: false, error: "Missing WOO_BASE_URL" },
        { status: 500 },
      );
    }

    const body = await req.json();
    console.log("[RELATED] body:", body);

    const productId = Number(body?.productId || 0);
    const categorySlug = String(body?.categorySlug || "")
      .trim()
      .toLowerCase();
    const limit = Math.min(12, Number(body?.limit || 12));

    // 1) ako imamo productId, prvo povuci taj product da dobijemo category
    let catSlug = categorySlug;

    if (!catSlug && productId) {
      const p = await storeFetch(`/wp-json/wc/store/v1/products/${productId}`);
      const cats = Array.isArray(p?.categories) ? p.categories : [];
      catSlug = String(cats?.[0]?.slug || "")
        .trim()
        .toLowerCase();
    }

    // 2) ako i dalje nema kategorije -> vrati prazno (ne 500)
    if (!catSlug) {
      return NextResponse.json({ ok: true, items: [] });
    }

    // 3) povuci related po kategoriji (store API podržava category slug parametar "category")
    const list = await storeFetch(
      `/wp-json/wc/store/v1/products?per_page=${limit + 1}&category=${encodeURIComponent(catSlug)}`,
    );

    const arr = Array.isArray(list) ? list : [];

    // izbaci current product
    const filtered = productId
      ? arr.filter((x) => Number(x?.id) !== productId)
      : arr;

    return NextResponse.json({ ok: true, items: filtered.slice(0, limit) });
  } catch (e) {
    console.error("[RELATED] ERROR:", e);
    return NextResponse.json(
      { ok: false, error: e?.message || "Server error" },
      { status: 500 },
    );
  }
}
