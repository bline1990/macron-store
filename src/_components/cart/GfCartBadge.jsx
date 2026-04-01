"use client";

import { useGfCart } from "@/_components/cart/GfCartProvider";

export default function GfCartBadge() {
  const { count } = useGfCart();

  if (!count) return null;

  return (
    <span className="absolute -top-1 -right-1 min-w-4.5 h-4.5 px-1 rounded-full bg-white text-black text-[11px] font-semibold flex items-center justify-center">
      {count}
    </span>
  );
}
