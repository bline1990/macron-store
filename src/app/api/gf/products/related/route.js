// src/app/api/gf/products/related/route.js
import { NextResponse } from "next/server";

const GF_BASE = (process.env.WOO_GF_BASE_URL || "").replace(/\/$/, "");
const GF_CK = process.env.WOO_GF_CONSUMER_KEY;
const GF_CS = process.env.WOO_GF_CONSUMER_SECRET;

// default kategorija iz env-a (ti si je već postavio)
const GF_CAT_DEFAULT = String(
  process.env.GF_MERCH_CATEGORY_SLUG || "gf-merch",
).trim();

async function wooGF(path) {
  const u = new URL(`${GF_BASE}${path}`);
  u.searchParams.set("consumer_key", GF_CK);
  u.searchParams.set("consumer_secret", GF_CS);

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

export async function POST(req) {
  try {
    if (!GF_BASE || !GF_CK || !GF_CS) {
      return NextResponse.json(
        { ok: false, error: "Missing GF Woo envs" },
        { status: 500 },
      );
    }

    const body = await req.json();

    // ✅ prihvati više varijanti inputa (da ne puca kad promijeniš client)
    const category =
      String(body?.categorySlug || body?.category || GF_CAT_DEFAULT).trim() ||
      GF_CAT_DEFAULT;

    const slug = String(body?.slug || body?.productSlug || "").trim();

    const productId = Number(body?.productId || 0);

    const limit = Math.min(12, Math.max(4, Number(body?.limit || 10)));

    // Store API: category filter po slug-u
    const wr = await wooGF(
      `/wp-json/wc/store/v1/products?category=${encodeURIComponent(category)}&per_page=${limit + 1}`,
    );

    if (!wr.ok) {
      return NextResponse.json(
        { ok: false, error: "GF related fetch failed", details: wr.json },
        { status: 500 },
      );
    }

    let list = Array.isArray(wr.json) ? wr.json : [];

    // ✅ makni current product (po slug-u ili id-u)
    if (slug) list = list.filter((p) => String(p?.slug || "") !== slug);
    if (productId) list = list.filter((p) => Number(p?.id || 0) !== productId);

    list = list.slice(0, limit);

    // ✅ VRATI items (da radi i main slider client), a možeš ostaviti i products radi kompatibilnosti
    return NextResponse.json({
      ok: true,
      items: list,
      products: list,
    });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: e?.message || "Server error" },
      { status: 500 },
    );
  }
}
