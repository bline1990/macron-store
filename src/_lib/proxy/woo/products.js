//_lib/proxy/woo/products.js

import "server-only";
import { wooV3Fetch } from "./v3";
import { wooStoreFetch } from "./store";
import { WOO_CACHE } from "@/_lib/woo/cacheConfig";

export async function getV3ProductsPage({
  page = 1,
  per_page = 100,
  category = "", // category ID
  orderby = "date",
  order = "desc",
  fetchOptions = {},
} = {}) {
  const query = {
    page: Number(page) || 1,
    per_page: Math.min(100, Number(per_page) || 100),
    status: "publish",
    orderby,
    order,
  };
  if (category) query.category = String(category);

  const {
    cache = "force-cache",
    next = { revalidate: WOO_CACHE.PRODUCTS_REVALIDATE },
  } = fetchOptions;
  if (process.env.NODE_ENV !== "production") {
    console.log("GET_V3_PRODUCTS_PAGE query:", query);
    console.log("GET_V3_PRODUCTS_PAGE cache/next:", { cache, next });
  }

  return wooV3Fetch(`/products`, {
    query,
    cache,
    next,
    ...fetchOptions,
  });
}
// PDP (može Store API)
export async function getStoreProductBySlug(slug) {
  const qs = new URLSearchParams({ slug: String(slug), per_page: "1" });

  const list = await wooStoreFetch(`/wp-json/wc/store/v1/products?${qs}`, {
    cache: "force-cache",
    next: { revalidate: WOO_CACHE.PDP_REVALIDATE },
  });

  return Array.isArray(list) ? list[0] || null : null;
}
