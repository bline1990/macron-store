import ProductGrid from "@/_components/products/ProductGrid";

export default function RelatedProducts({ lang, products = [] }) {
  if (!products.length) return null;

  return (
    <section className="mt-16">
      <div className="flex items-end justify-between gap-6">
        <h2 className="text-xl font-semibold">You may also like</h2>
        <p className="text-sm text-neutral-500">{products.length} items</p>
      </div>

      <div className="mt-6">
        <ProductGrid lang={lang} products={products} />
      </div>
    </section>
  );
}
