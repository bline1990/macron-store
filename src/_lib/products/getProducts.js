import "server-only";

import { getV3ProductsPage } from "@/_lib/proxy/woo/products";
import { getCategoryIdBySlug } from "@/_lib/proxy/woo/categories";

// ---------- helpers ----------
function toNum(v) {
  const n = Number(String(v ?? "").replace(",", "."));
  return Number.isFinite(n) ? n : 0;
}

// "HNK Hajduk Split" -> "hnk-hajduk-split"
function slugify(v) {
  return String(v || "")
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

// V3 attributes: [{ slug:"pa_essentials", options:["bags-backpaks"] }]
function normAttrKey(v) {
  return String(v || "")
    .trim()
    .toLowerCase()
    .replace(/^pa_/, "");
}

function getAttrOptionSlugsV3(product, wantSlug) {
  const attrs = Array.isArray(product?.attributes) ? product.attributes : [];
  const want = normAttrKey(wantSlug);

  const found = attrs.find((a) => {
    const s1 = normAttrKey(a?.slug);
    const s2 = normAttrKey(a?.name);
    return s1 === want || s2 === want;
  });

  const options = Array.isArray(found?.options) ? found.options : [];
  return options.map((o) => slugify(o));
}

function normalizeProductV3(p) {
  const img = p?.images?.[0]?.src || "/placeholder.jpg";

  const price = toNum(p?.price);
  const regular = toNum(p?.regular_price);
  const sale = toNum(p?.sale_price);

  const onSale = !!p?.on_sale;

  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    price: onSale ? sale || price : price,
    oldPrice: onSale ? regular || null : null,
    image: img,
    badge: onSale ? "Sale" : null,

    // za filtere u app
    _terms: {
      gender: getAttrOptionSlugsV3(p, "gender"),
      size: getAttrOptionSlugsV3(p, "size"),
      club: getAttrOptionSlugsV3(p, "club"),
      essentials: getAttrOptionSlugsV3(p, "essentials"),
      gf: getAttrOptionSlugsV3(p, "gran-futbolista"),
    },

    // kategorije (sport rješavamo preko category filtera u requestu)
    _categories: (p?.categories || []).map((c) =>
      String(c?.slug || "").toLowerCase(),
    ),
  };
}

function mapSort(sort) {
  switch (sort) {
    case "price-asc":
      return { orderby: "price", order: "asc" };
    case "price-desc":
      return { orderby: "price", order: "desc" };
    case "newest":
    default:
      return { orderby: "date", order: "desc" };
  }
}

function applyFilters(items, filters = {}) {
  const sale = !!filters.sale;

  const gender = String(filters.gender || "").toLowerCase();
  const size = String(filters.size || "").toLowerCase();
  const club = String(filters.club || "").toLowerCase();
  const essentials = String(filters.essentials || "").toLowerCase();
  const gf = String(filters.gf || "").toLowerCase();

  return items.filter((p) => {
    if (sale && !p.badge) return false;

    if (gender && !p._terms.gender.includes(gender)) return false;
    if (size && !p._terms.size.includes(size)) return false;
    if (club && !p._terms.club.includes(club)) return false;
    if (essentials && !p._terms.essentials.includes(essentials)) return false;
    if (gf && !p._terms.gf.includes(gf)) return false;

    return true;
  });
}

function sortItems(items, sort) {
  if (sort === "price-asc")
    return [...items].sort((a, b) => toNum(a.price) - toNum(b.price));
  if (sort === "price-desc")
    return [...items].sort((a, b) => toNum(b.price) - toNum(a.price));
  return items;
}

/**
 * ✅ ključ: NE fetchamo 500 uvijek.
 * Fetchamo V3 stranice dok ne skupimo dovoljno filtered itema za traženu stranicu.
 */
async function fetchEnoughFiltered({
  categoryId,
  sort,
  page,
  perPage,
  filters,
  maxPages = 20, // dovoljno za 43 proizvoda, ali ostavi buffer
} = {}) {
  const { orderby, order } = mapSort(sort);

  const need = page * perPage; // koliko itema trebamo minimalno nakon filtera
  const collected = [];
  let totalRaw = 0;

  for (let p = 1; p <= maxPages; p++) {
    const batch = await getV3ProductsPage({
      page: p,
      per_page: 100,
      category: categoryId || "",
      orderby,
      order,
      fetchOptions: {
        cache: "force-cache",
        next: { revalidate: 600 }, // 10 min ISR
      },
    });

    if (!Array.isArray(batch) || batch.length === 0) break;

    totalRaw += batch.length;

    const normalized = batch.map(normalizeProductV3);
    let filtered = applyFilters(normalized, filters);
    filtered = sortItems(filtered, sort);

    collected.push(...filtered);

    // čim imamo dovoljno za traženu stranicu + još malo, prekidamo
    if (collected.length >= need) break;

    // ako je zadnja stranica
    if (batch.length < 100) break;
  }

  return { collected, totalRaw };
}

export async function getProducts({
  page = 1,
  perPage = 12,
  sort = "newest",
  filters = {},
} = {}) {
  const p = Math.max(1, Number(page) || 1);
  const pp = Math.max(1, Number(perPage) || 12);

  // ✅ sport = Woo kategorija (slug)
  // ako je sport="" => sve kategorije
  const sportSlug = String(filters?.sport || "")
    .trim()
    .toLowerCase();
  const categoryId = sportSlug ? await getCategoryIdBySlug(sportSlug) : "";

  const { collected } = await fetchEnoughFiltered({
    categoryId,
    sort,
    page: p,
    perPage: pp,
    filters,
  });

  // pagination slice
  const start = (p - 1) * pp;
  const end = start + pp;
  const pageItems = collected
    .slice(start, end)
    .map(({ _terms, _categories, ...rest }) => rest);

  // total = koliko ukupno imamo nakon filtera (za male shopove dovoljno)
  // ako želiš 100% točan total za ogromne shopove, onda moramo do kraja page loop — ali ti imaš 43.
  const total = collected.length;

  return { items: pageItems, total };
}
