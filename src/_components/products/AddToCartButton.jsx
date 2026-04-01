"use client";

import { useCart } from "../cart/CartProvider";

export default function AddToCartButton({ product }) {
  const { addItem } = useCart();

  // ✅ uvijek uzmi cents iz product.price_cents (Store API)
  const priceCents =
    product?.price_cents != null
      ? String(product.price_cents)
      : product?.prices?.price != null
        ? String(product.prices.price)
        : String(Math.round((Number(product?.price) || 0) * 100));

  return (
    <button
      type="button"
      onClick={() =>
        addItem({
          productId: product.id,
          slug: product.slug,
          name: product.name,

          // ✅ OVO JE KLJUČ
          price_cents: priceCents,

          // image može string ili object
          image: product.image_obj ?? product.image,
          qty: 1,
          size: product.size || "", // ako nemaš size ovdje, ostavi ""
        })
      }
      className="w-full text-[11px] font-semibold uppercase tracking-[0.18em] border border-black bg-black text-white py-2.5 rounded hover:bg-white hover:text-black transition focus:outline-none focus:ring-2 focus:ring-black/30"
    >
      Add to cart
    </button>
  );
}
