"use client";

import { forwardRef, useState } from "react";
import { useCart } from "../cart/CartProvider";

const TEXT = {
  hr: {
    quantity: "Količina",
    addToCart: "Dodaj u košaricu",
    errSelectSize: "Molimo odaberi veličinu za nastavak.",
    errOutOfStock: "Odabrana veličina nije na zalihi.",
  },
  en: {
    quantity: "Quantity",
    addToCart: "Add to cart",
    errSelectSize: "Please select a size to continue.",
    errOutOfStock: "Selected size is out of stock.",
  },
};

const AddToCartPanel = forwardRef(function AddToCartPanel(
  { lang = "hr", product, picked },
  ref,
) {
  const t = TEXT[lang] || TEXT.hr;
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");

  const canAdd = Boolean(picked?.size) && picked?.in_stock;

  function handleAdd() {
    if (!picked?.size) {
      setError(t.errSelectSize);
      return;
    }
    if (!picked?.in_stock) {
      setError(t.errOutOfStock);
      return;
    }
    setError("");

    addItem({
      productId: product.id || null,
      variationId: picked.variationId || null,
      slug: product.slug,
      name: product.name,
      price_cents: String(picked.price_cents || "0"),
      image: product?.images?.[0] || "/placeholder-product1.jpg",
      size: picked.size,
      qty,
    });
  }

  return (
    <div ref={ref}>
      <div className="mt-8 flex items-center gap-3">
        <select
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
          className="border border-neutral-300 rounded-md px-3 py-3 text-sm bg-white"
          aria-label={t.quantity}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={handleAdd}
          disabled={!canAdd}
          className={[
            "flex-1 text-[11px] font-semibold uppercase tracking-[0.18em] py-3 rounded transition",
            "border border-black",
            canAdd
              ? "bg-black text-white hover:bg-white hover:text-black focus:outline-none focus:ring-2 focus:ring-black/30"
              : "bg-neutral-200 text-neutral-500 border-neutral-200 cursor-not-allowed",
          ].join(" ")}
        >
          {t.addToCart}
        </button>
      </div>

      {error && (
        <p className="mt-3 text-xs text-red-600 font-medium">{error}</p>
      )}
    </div>
  );
});

export default AddToCartPanel;
