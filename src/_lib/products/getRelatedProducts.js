// src/_lib/products/getRelatedProducts.js
import "server-only";

const BASE = (process.env.WOO_BASE_URL || "").replace(/\/$/, "");

// Koristimo STORE API (ne treba consumer_key/secret) – brže i sigurnije za listing
async function storeFetch(url, { cache = "force-cache", next } = {}) {
  const res = await fetch(`${BASE}${url}`, {
    cache,
    next,
    headers: { Accept: "application/json" },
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
      `Store API error ${res.status}: ${typeof json === "string" ? json : JSON.stringify(json)}`,
    );
  }
  return json;
}

function pickFirstCategoryId(product) {
  const cats = Array.isArray(product?.categories) ? product.categories : [];
  return cats?.[0]?.id ? Number(cats[0].id) : null;
}

function pickFirstBrandId(product) {
  // ovisi o pluginu, ali ti u store response ima "brands":[{id,...}]
  const brands = Array.isArray(product?.brands) ? product.brands : [];
  return brands?.[0]?.id ? Number(brands[0].id) : null;
}

export async function getRelatedProducts({
  product,
  productId,
  perPage = 8,
  cache = "force-cache",
  next = { revalidate: 300 },
} = {}) {
  const currentId = Number(productId || product?.id || 0) || 0;
  const categoryId = pickFirstCategoryId(product);
  const brandId = pickFirstBrandId(product);

  // 1) pokušaj: ista kategorija (+ opcionalno brand)
  if (categoryId) {
    const qs = new URLSearchParams({
      per_page: String(perPage),
      page: "1",
      exclude: currentId ? String(currentId) : "",
      orderby: "date",
      order: "desc",
      category: String(categoryId),
    });

    // ako imamo brand, dodatno suzimo
    if (brandId) qs.set("brand", String(brandId));

    const list = await storeFetch(`/wp-json/wc/store/v1/products?${qs}`, {
      cache,
      next,
    });

    if (Array.isArray(list) && list.length) return list;
  }

  // 2) fallback: newest (bez current)
  const qs2 = new URLSearchParams({
    per_page: String(perPage),
    page: "1",
    exclude: currentId ? String(currentId) : "",
    orderby: "date",
    order: "desc",
  });

  const fallback = await storeFetch(`/wp-json/wc/store/v1/products?${qs2}`, {
    cache,
    next,
  });

  return Array.isArray(fallback) ? fallback : [];
}
