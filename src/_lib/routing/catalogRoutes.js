export const ROUTE_FILTERS = {
  "club-shop": {
    mode: "club",
    // club-shop landing nema default category (prikazuje klubove)
  },
  teamwear: {
    mode: "listing",
    // teamwear listing po defaultu baza category slug u Woo:
    baseCategorySlug: "teamwear",
  },
  essentials: { mode: "listing", baseCategorySlug: "essentials" },
  "jnr-essentials": { mode: "listing", baseCategorySlug: "jnr-essentials" },
  "jnr-teamwear": { mode: "listing", baseCategorySlug: "jnr-teamwear" },
};
