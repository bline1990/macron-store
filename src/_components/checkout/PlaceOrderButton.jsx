"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/_components/cart/CartProvider";

export default function PlaceOrderButton({ lang }) {
  const router = useRouter();
  const { items, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function placeOrder() {
    setErr("");

    if (!items || items.length === 0) {
      setErr("Cart is empty.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/orders/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currency: "EUR",
          cartItems: items.map((it) => ({
            productId: it.productId, // ✅
            name: it.name,
            price_cents: String(it.price_cents || "0"), // ✅
            qty: Number(it.qty || 1),
            size: it.size || "",
          })),
        }),
      });

      const json = await res.json();

      if (!json.ok) {
        setLoading(false);
        setErr(json.error || "Failed to create order");
        return;
      }

      if (typeof clearCart === "function") clearCart();

      setLoading(false);
      router.push(`/${lang}/checkout/success?order=${json.orderId}`);
    } catch (e) {
      setLoading(false);
      setErr("Network error");
    }
  }

  return (
    <div>
      {err && <p className="mb-3 text-sm text-red-600 font-semibold">{err}</p>}

      <button
        type="button"
        onClick={placeOrder}
        disabled={loading}
        className={[
          "w-full text-[11px] font-semibold uppercase tracking-[0.18em] py-3 rounded border transition",
          loading
            ? "border-neutral-300 text-neutral-400 cursor-not-allowed"
            : "border-black bg-black text-white hover:bg-white hover:text-black",
        ].join(" ")}
      >
        {loading ? "Placing…" : "Place order"}
      </button>
    </div>
  );
}
