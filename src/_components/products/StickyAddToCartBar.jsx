"use client";

import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/_components/cart/CartProvider";

const TEXT = {
  hr: {
    product: "Proizvod",
    size: "Veličina",
    chooseSize: "Odaberi veličinu",
    quantity: "Količina",
    add: "Dodaj",
    errSelectSize: "Prvo odaberi veličinu.",
    errOutOfStock: "Odabrana veličina nije na zalihi.",
  },
  en: {
    product: "Product",
    size: "Size",
    chooseSize: "Choose size",
    quantity: "Quantity",
    add: "Add",
    errSelectSize: "Select size first.",
    errOutOfStock: "Selected size is out of stock.",
  },
};

function pickImage(product) {
  return product?.images?.[0] || "/placeholder-product1.jpg";
}

export default function StickyAddToCartBar({
  lang = "hr",
  product,
  picked,
  anchorRef,
}) {
  const t = TEXT[lang] || TEXT.hr;

  const [show, setShow] = useState(false);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const { addItem } = useCart();

  const canAdd = Boolean(picked?.size) && picked?.in_stock;

  const title = useMemo(() => {
    const productTitle = product?.name || t.product;
    return productTitle.length > 32
      ? productTitle.slice(0, 32) + "…"
      : productTitle;
  }, [product, t.product]);

  useEffect(() => {
    const el = anchorRef?.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => setShow(!entries[0].isIntersecting),
      { threshold: 0.2 },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [anchorRef]);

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
      productId: product?.id || null,
      variationId: picked?.variationId || null,
      slug: product?.slug,
      name: product?.name,
      price_cents: String(picked?.price_cents || "0"),
      image: pickImage(product),
      size: picked?.size,
      qty,
    });
  }

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-150 md:hidden border-t border-neutral-200 bg-white">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-neutral-900 truncate">
              {title}
            </p>
            <p className="text-[11px] text-neutral-500">
              {picked?.size ? `${t.size}: ${picked.size}` : t.chooseSize}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <select
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="border border-neutral-300 rounded-md px-2 py-2 text-sm bg-white"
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
                "text-[11px] font-semibold uppercase tracking-[0.18em] px-4 py-2 rounded border transition",
                canAdd
                  ? "border-black bg-black text-white"
                  : "border-neutral-200 bg-neutral-200 text-neutral-500 cursor-not-allowed",
              ].join(" ")}
            >
              {t.add}
            </button>
          </div>
        </div>

        {error && (
          <p className="mt-2 text-[11px] text-red-600 font-medium">{error}</p>
        )}
      </div>
    </div>
  );
}
