// src/_lib/proxy/woo/categories.js
import "server-only";
import { wooStoreFetch } from "./store";
import { WOO_CACHE } from "@/_lib/woo/cacheConfig";

let _catsCache = null; // { ts:number, mapSlug:Map, mapName:Map }
const TTL_MS = 1000 * 60 * 30; // 30 min

export async function getCategoryIdBySlug(slug) {
  if (!slug) return null;
  const want = String(slug).trim().toLowerCase();
  const now = Date.now();

  // In-memory quick cache
  if (_catsCache && now - _catsCache.ts < TTL_MS) {
    const idFromSlug = _catsCache.mapSlug.get(want);
    if (idFromSlug) return idFromSlug;

    // fallback: try name match if slug not found
    const idFromName = _catsCache.mapName.get(want);
    if (idFromName) return idFromName;
    return null;
  }

  const cats = await wooStoreFetch(
    `/wp-json/wc/store/v1/products/categories?per_page=100`,
    {
      cache: "force-cache",
      next: { revalidate: WOO_CACHE.CATEGORIES_REVALIDATE },
    },
  );

  const mapSlug = new Map();
  const mapName = new Map();

  (cats || []).forEach((c) => {
    const s = String(c.slug || "").toLowerCase();
    const n = String(c.name || "").toLowerCase();
    const id = c.id;
    if (s) mapSlug.set(s, id);
    if (n) mapName.set(n, id);
  });

  _catsCache = { ts: now, mapSlug, mapName };

  // Try slug first, then name
  return mapSlug.get(want) ?? mapName.get(want) ?? null;
}
