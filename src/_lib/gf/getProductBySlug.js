// src/_lib/gf/getGfProductBySlug.js
import "server-only";
import { gfWoo } from "./gfWoo";

export async function getGfProductBySlug(slug) {
  const s = String(slug || "").trim();
  if (!s) return null;

  const r = await gfWoo(
    `/wp-json/wc/v3/products?slug=${encodeURIComponent(s)}&status=publish`,
  );
  if (!r.ok) return null;

  const p = Array.isArray(r.json) ? r.json[0] : null;
  return p || null;
}
