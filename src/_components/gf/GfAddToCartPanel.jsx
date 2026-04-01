"use client";

// src/_components/gf/GfAddToCartPanel.jsx
import { forwardRef, useState } from "react";
import { useGfCart } from "@/_components/cart/GfCartProvider";

function toNumber(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

const GfAddToCartPanel = forwardRef(function GfAddToCartPanel(
  { product, picked },
  ref,
) {
  const { addItem } = useGfCart();
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");

  const canAdd = Boolean(picked?.size) && picked?.in_stock;

  function handleAdd() {
    if (!picked?.size) {
      setError("Please select a size to continue.");
      return;
    }
    if (!picked?.in_stock) {
      setError("Selected size is out of stock.");
      return;
    }
    setError("");

    addItem({
      productId: product.id || null,
      variationId: picked.variationId || null,
      slug: product.slug,
      name: product.name,
      price_cents: String(picked.price_cents || "0"),
      currency: product?.prices?.currency_code || "EUR",
      image: product?.images?.[0] || "/placeholder-product1.jpg",
      size: picked.size,
      qty: Math.max(1, toNumber(qty, 1)),
    });
  }

  return (
    <div ref={ref}>
      <div className="mt-8 flex items-center gap-3">
        <select
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
          className="border border-neutral-300 rounded-md px-3 py-3 text-sm bg-white"
          aria-label="Quantity"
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
          Add to cart
        </button>
      </div>

      {error && (
        <p className="mt-3 text-xs text-red-600 font-medium">{error}</p>
      )}
    </div>
  );
});

export default GfAddToCartPanel;
