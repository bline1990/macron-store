"use client";

import { useCart } from "./CartProvider";

export default function CartBadge() {
  const { count, hydrated } = useCart();

  if (!hydrated) return null;
  if (!count) return null;

  return (
    <span
      className="absolute -top-1 -right-1 min-w-4 h-4 px-1
      rounded-full bg-white text-black text-[10px] font-bold
      flex items-center justify-center leading-none"
    >
      {count}
    </span>
  );
}
