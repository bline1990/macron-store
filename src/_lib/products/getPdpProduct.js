//_lib/products/getPdpProducts.js

import "server-only";
import { wooV3Fetch } from "@/_lib/proxy/woo/v3";
import { wooStoreFetch } from "@/_lib/proxy/woo/store";

function toNum(v) {
  const n = Number(String(v ?? "").replace(",", "."));
  return Number.isFinite(n) ? n : 0;
}

function eurToCents(priceStr) {
  // v3 price strings: "60", "29.99"
  const euros = toNum(priceStr);
  return String(Math.round(euros * 100));
}

function getStoreSizes(product) {
  // Store API: attributes -> terms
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
  const list = await wooStoreFetch(`/wp-json/wc/store/v1/products?${qs}`, {
    cache: "no-store",
  });
  return Array.isArray(list) ? list[0] || null : null;
}

async function fetchAllVariations(productId, max = 200) {
  // v3: /products/{id}/variations
  const per_page = 100;
  const out = [];

  for (let page = 1; page <= Math.ceil(max / per_page); page++) {
    const batch = await wooV3Fetch(`/products/${productId}/variations`, {
      query: { per_page, page, status: "publish" },
      cache: "no-store",
    });

    if (!Array.isArray(batch) || batch.length === 0) break;
    out.push(...batch);
    if (batch.length < per_page) break;
    if (out.length >= max) break;
  }

  return out.slice(0, max);
}

function normalizeVariableOptions(variations) {
  // option: size -> variationId + price_cents + in_stock
  const options = [];

  for (const v of variations || []) {
    const attrs = Array.isArray(v?.attributes) ? v.attributes : [];

    // Woo v3 variation attribute example:
    // { name:"Size", option:"M" } or { name:"pa_size", option:"M" }
    const sizeAttr =
      attrs.find((a) => String(a?.name || "").toLowerCase() === "size") ||
      attrs.find((a) => String(a?.name || "").toLowerCase() === "pa_size") ||
      attrs.find((a) => String(a?.slug || "").toLowerCase() === "pa_size") ||
      null;

    const size = String(sizeAttr?.option || "").trim();
    if (!size) continue;

    const inStock =
      v?.stock_status === "instock" || v?.stock_status === "onbackorder";

    // v3: prefer sale_price, then price, then regular_price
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

  // unique by size (keep first)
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

  // ako nema size attribute u Woo, možeš fallback na listu,
  // ali bolje je da Woo uvijek ima size terms.
  const list = sizes.length ? sizes : ["XS", "S", "M", "L", "XL", "XXL"];

  return list.map((s) => ({
    key: s,
    size: s,
    variationId: null,
    in_stock: inStock,
    price_cents: cents,
  }));
}

export async function getPdpProduct(slug) {
  const product = await getStoreProductBySlug(slug);
  if (!product) return { product: null, options: [] };

  if (product?.type === "variable") {
    // Store API product.id je isti ID kao v3 product.id
    const vars = await fetchAllVariations(product.id, 200);
    const options = normalizeVariableOptions(vars);
    return { product, options };
  }

  // simple
  return { product, options: normalizeSimpleOptions(product) };
}
