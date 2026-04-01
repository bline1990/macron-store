export default function ProductMeta({ product }) {
  return (
    <div>
      {product.badge && (
        <span className="inline-flex text-[11px] font-semibold tracking-[0.18em] uppercase px-2 py-1 bg-black text-white rounded">
          {product.badge}
        </span>
      )}

      <h1 className="mt-3 text-3xl font-semibold">{product.name}</h1>

      <div className="mt-4 flex items-baseline gap-3">
        <p className="text-xl font-bold">€{Number(product.price).toFixed(2)}</p>

        {product.oldPrice && (
          <p className="text-sm text-neutral-500 line-through">
            €{Number(product.oldPrice).toFixed(2)}
          </p>
        )}
      </div>

      <p className="mt-5 text-sm text-neutral-600 leading-6">
        {product.description ||
          "Placeholder opis proizvoda. Ovdje će doći WooCommerce description."}
      </p>
    </div>
  );
}
