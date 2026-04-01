import "server-only";

export const WOO_CACHE = {
  CATEGORIES_REVALIDATE: 60 * 60 * 6, // 6h
  PRODUCTS_REVALIDATE: 60 * 10, // 10 min
  PDP_REVALIDATE: 60 * 10, // 10 min
};
