"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartProvider";

function getImageSrc(image) {
  if (image && typeof image === "object") {
    return image.src || image.thumbnail || "/placeholder-product1.jpg";
  }
  if (typeof image === "string" && image.trim()) return image;
  return "/placeholder-product1.jpg";
}

function toNumber(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function unitPriceEUR(item) {
  if (item?.price_cents != null) return toNumber(item.price_cents) / 100;

  const p = toNumber(item?.price, 0);
  if (p >= 1000) return p / 100;
  return p;
}

function formatEUR(value) {
  const n = toNumber(value, 0);
  return `€${n.toFixed(2)}`;
}

export default function CartItemRow({ item, lang, dict }) {
  const { updateQty, removeItem } = useCart();
  const imgSrc = getImageSrc(item.image);

  const priceEUR = unitPriceEUR(item);
  const qty = toNumber(item.qty, 1);
  const lineTotal = priceEUR * qty;

  const ci = dict?.cart?.item || {};
  const a11y = dict?.cart?.a11y || {};

  function dec() {
    const next = Math.max(1, qty - 1);
    updateQty(item.key, next);
  }

  function inc() {
    const next = Math.min(99, qty + 1);
    updateQty(item.key, next);
  }

  return (
    <div className="p-5 md:p-6 flex gap-4">
      {/* Image */}
      <Link
        href={`/${lang}/products/${item.slug}`}
        className="relative w-24 h-28 md:w-28 md:h-32 bg-neutral-100 rounded-lg overflow-hidden shrink-0"
      >
        <Image
          src={imgSrc}
          alt={item.name || "Product"}
          fill
          className="object-cover"
          sizes="120px"
        />
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <Link
              href={`/${lang}/products/${item.slug}`}
              className="text-sm font-semibold text-neutral-900 hover:underline underline-offset-4 line-clamp-2"
            >
              {item.name}
            </Link>

            <p className="mt-2 text-xs text-neutral-500">
              {ci.size || "Size"}:{" "}
              <span className="text-neutral-700 font-semibold">
                {item.size || "—"}
              </span>
            </p>

            <p className="mt-1 text-xs text-neutral-500">
              {ci.unit_price || "Unit price"}:{" "}
              <span className="text-neutral-700 font-semibold">
                {formatEUR(priceEUR)}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => removeItem(item.key)}
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500 hover:text-black shrink-0"
          >
            {ci.remove || "Remove"}
          </button>
        </div>

        {/* Qty + total */}
        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={dec}
              className="w-10 h-10 rounded-md border border-neutral-300 hover:border-black transition"
              aria-label={a11y.dec_qty || "Decrease quantity"}
            >
              –
            </button>

            <div className="w-12 h-10 rounded-md border border-neutral-300 flex items-center justify-center text-sm font-semibold">
              {qty}
            </div>

            <button
              type="button"
              onClick={inc}
              className="w-10 h-10 rounded-md border border-neutral-300 hover:border-black transition"
              aria-label={a11y.inc_qty || "Increase quantity"}
            >
              +
            </button>

            <select
              value={qty}
              onChange={(e) => updateQty(item.key, Number(e.target.value))}
              className="ml-2 h-10 rounded-md border border-neutral-300 px-2 text-sm bg-white md:hidden"
              aria-label={a11y.qty_select || "Quantity select"}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          <p className="text-sm font-bold text-neutral-900">
            {formatEUR(lineTotal)}
          </p>
        </div>
      </div>
    </div>
  );
}
