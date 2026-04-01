import ProductGrid from "@/_components/products/ProductGrid";
import { getProducts } from "@/_lib/products/getProducts";

export default async function FeaturedProducts({ lang }) {
  const { items } = await getProducts({
    page: 1,
    perPage: 4,
    sort: "newest",
    filters: {},
  });

  return <ProductGrid lang={lang} products={items} />;
}
