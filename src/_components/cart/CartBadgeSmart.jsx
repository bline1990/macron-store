"use client";

import { usePathname } from "next/navigation";
import CartBadge from "@/_components/cart/CartBadge";
import GfCartBadge from "@/_components/cart/GfCartBadge";

export default function CartBadgeSmart() {
  const pathname = usePathname();
  const isGf = pathname.includes("/gf") || pathname.includes("/gf-");
  return isGf ? <GfCartBadge /> : <CartBadge />;
}
