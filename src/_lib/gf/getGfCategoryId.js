// src/_lib/gf/getGfCategoryId.js
import "server-only";
import { gfWoo } from "./gfWoo";

export async function getGfCategoryIdBySlug(slug) {
  const s = String(slug || "").trim();
  if (!s) return null;

  const r = await gfWoo(
    `/wp-json/wc/v3/products/categories?slug=${encodeURIComponent(s)}`,
  );
  if (!r.ok) return null;

  const cat = Array.isArray(r.json) ? r.json[0] : null;
  return cat?.id ? Number(cat.id) : null;
}
