"use client";

// src/_components/gf/StickyGfAddToCartBar.jsx
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useGfCart } from "../cart/GfCartProvider";

function moneyFromCents(price, currency = "EUR") {
  const n = Number(price || 0) / 100;
  return new Intl.NumberFormat("hr-HR", { style: "currency", currency }).format(
    n,
  );
}

export default function StickyGfAddToCartBar({
  lang,
  product,
  picked,
  anchorRef,
}) {
  const { count } = useGfCart();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = anchorRef?.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setShow(!entry.isIntersecting),
      { threshold: 0.1 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [anchorRef]);

  const price = useMemo(() => {
    const cents = picked?.price_cents ?? product?.prices?.price;
    const cur = product?.prices?.currency_code || "EUR";
    return moneyFromCents(cents, cur);
  }, [picked, product]);

  if (!show) return null;

  return (
    <div className="fixed bottom-4 left-0 right-0 z-50 px-4">
      <div className="max-w-6xl mx-auto rounded-2xl border border-neutral-200 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.12)] p-4 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-semibold truncate">{product?.name}</p>
          <p className="mt-1 text-xs text-neutral-500">
            {picked?.size ? `Size: ${picked.size} • ` : ""}
            {price}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={`/${lang}/gf-cart`}
            className="px-4 h-10 inline-flex items-center justify-center rounded-xl border border-neutral-300 bg-white text-black
                       text-[11px] font-semibold uppercase tracking-[0.18em]
                       hover:border-black transition"
          >
            Cart ({count || 0})
          </Link>

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              anchorRef?.current?.scrollIntoView({
                behavior: "smooth",
                block: "center",
              });
            }}
            className="px-4 h-10 inline-flex items-center justify-center rounded-xl border border-black bg-black text-white
                       text-[11px] font-semibold uppercase tracking-[0.18em]
                       hover:bg-white hover:text-black transition"
          >
            Add
          </a>
        </div>
      </div>
    </div>
  );
}
