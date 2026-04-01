// src/_lib/gf/getGfPdpProduct.js
import "server-only";

const GF_BASE = (process.env.WOO_GF_BASE_URL || "").replace(/\/$/, "");
const GF_CK = process.env.WOO_GF_CONSUMER_KEY;
const GF_CS = process.env.WOO_GF_CONSUMER_SECRET;

function toNum(v) {
  const n = Number(String(v ?? "").replace(",", "."));
  return Number.isFinite(n) ? n : 0;
}

function eurToCents(priceStr) {
  const euros = toNum(priceStr);
  return String(Math.round(euros * 100));
}

async function gfFetch(path, { cache = "no-store" } = {}) {
  if (!GF_BASE) throw new Error("Missing WOO_GF_BASE_URL");
  const cleanPath = String(path || "").trim(); // ✅ skida razmake
  const u = new URL(`${GF_BASE}${cleanPath}`);

  // ✅ auth preko query stringa (kao i u ostalim tvojim routama)
  u.searchParams.set("consumer_key", GF_CK);
  u.searchParams.set("consumer_secret", GF_CS);

  const res = await fetch(u.toString(), {
    headers: { Accept: "application/json" },
    cache,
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

function getStoreSizes(product) {
  const attrs = Array.isArray(product?.attributes) ? product.attributes : [];
  const sizeAttr =
    attrs.find((a) => String(a?.taxonomy || "").toLowerCase() === "pa_size") ||
    attrs.find((a) => String(a?.name || "").toLowerCase() === "size");

  const terms = Array.isArray(sizeAttr?.terms) ? sizeAttr.terms : [];
  return terms.map((t) => String(t?.name || "").trim()).filter(Boolean);
}

function pickStoreCents(product) {
  const cents = product?.prices?.price; // Store API cents string
  const n = Number(cents);
  return Number.isFinite(n) ? String(n) : "0";
}

async function getStoreProductBySlug(slug) {
  const qs = new URLSearchParams({ slug: String(slug), per_page: "1" });

  // ✅ nema razmaka ispred /wp-json...
  const wr = await gfFetch(`/wp-json/wc/store/v1/products?${qs}`, {
    cache: "no-store",
  });

  if (!wr.ok) return null;

  const list = wr.json;
  return Array.isArray(list) ? list[0] || null : null;
}

async function fetchAllVariations(productId, max = 200) {
  // v3: /products/{id}/variations
  const per_page = 100;
  const out = [];

  for (let page = 1; page <= Math.ceil(max / per_page); page++) {
    const qs = new URLSearchParams({
      per_page: String(per_page),
      page: String(page),
      status: "publish",
    });

    const wr = await gfFetch(
      `/wp-json/wc/v3/products/${productId}/variations?${qs}`,
      { cache: "no-store" },
    );

    if (!wr.ok) break;

    const batch = wr.json;
    if (!Array.isArray(batch) || batch.length === 0) break;

    out.push(...batch);
    if (batch.length < per_page) break;
    if (out.length >= max) break;
  }

  return out.slice(0, max);
}

function normalizeVariableOptions(variations) {
  const options = [];

  for (const v of variations || []) {
    const attrs = Array.isArray(v?.attributes) ? v.attributes : [];

    const sizeAttr =
      attrs.find((a) => String(a?.name || "").toLowerCase() === "size") ||
      attrs.find((a) => String(a?.name || "").toLowerCase() === "pa_size") ||
      attrs.find((a) => String(a?.slug || "").toLowerCase() === "pa_size") ||
      null;

    const size = String(sizeAttr?.option || "").trim();
    if (!size) continue;

    const inStock =
      v?.stock_status === "instock" || v?.stock_status === "onbackorder";

    const cents =
      eurToCents(v?.sale_price) ||
      eurToCents(v?.price) ||
      eurToCents(v?.regular_price) ||
      "0";

    options.push({
      key: size,
      size,
      variationId: Number(v?.id) || null,
      in_stock: !!inStock,
      price_cents: cents,
    });
  }

  const seen = new Set();
  const uniq = [];
  for (const o of options) {
    const k = o.size.toUpperCase();
    if (seen.has(k)) continue;
    seen.add(k);
    uniq.push(o);
  }

  return uniq;
}

function normalizeSimpleOptions(product) {
  const sizes = getStoreSizes(product);
  const cents = pickStoreCents(product);
  const inStock = !!product?.is_in_stock;

  const list = sizes.length ? sizes : ["XS", "S", "M", "L", "XL", "XXL"];

  return list.map((s) => ({
    key: s,
    size: s,
    variationId: null,
    in_stock: inStock,
    price_cents: cents,
  }));
}

export async function getGfPdpProduct(slug) {
  if (!GF_BASE || !GF_CK || !GF_CS) return { product: null, options: [] };

  const product = await getStoreProductBySlug(slug);
  if (!product) return { product: null, options: [] };

  if (product?.type === "variable") {
    const vars = await fetchAllVariations(product.id, 200);
    const options = normalizeVariableOptions(vars);
    return { product, options };
  }

  return { product, options: normalizeSimpleOptions(product) };
}
