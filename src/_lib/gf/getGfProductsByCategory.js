// src/_lib/gf/getGfProductsByCategory.js
import "server-only";
import { getGfCategoryIdBySlug } from "./getGfCategoryId";
import { gfWoo } from "./gfWoo";

export async function getGfMerchProducts() {
  const slug = process.env.GF_MERCH_CATEGORY_SLUG || "gf-merch";
  const catId = await getGfCategoryIdBySlug(slug);
  if (!catId) return [];

  const r = await gfWoo(
    `/wp-json/wc/v3/products?category=${catId}&per_page=100&status=publish`,
  );
  if (!r.ok) return [];

  return Array.isArray(r.json) ? r.json : [];
}
