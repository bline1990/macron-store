export default function ProductFacts({ product }) {
  // placeholder: kasnije dođe iz Woo (sku) + Phantom (stock)
  const sku = product.sku || product.id || "—";
  const stockLabel = product.inStock === false ? "Out of stock" : "In stock";

  return (
    <div className="mt-6 grid grid-cols-2 gap-4 text-xs text-neutral-600">
      <div className="border border-neutral-200 rounded-lg p-4">
        <p className="uppercase tracking-[0.18em] text-neutral-500 font-semibold">
          SKU
        </p>
        <p className="mt-2 text-neutral-900 font-semibold">{sku}</p>
      </div>

      <div className="border border-neutral-200 rounded-lg p-4">
        <p className="uppercase tracking-[0.18em] text-neutral-500 font-semibold">
          Availability
        </p>
        <p className="mt-2 text-neutral-900 font-semibold">{stockLabel}</p>
      </div>
    </div>
  );
}
