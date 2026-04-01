"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/_components/cart/CartProvider";

const TEXT = {
  hr: {
    finalizing: "Završavanje plaćanja...",
  },
  en: {
    finalizing: "Finalizing payment...",
  },
};

export default function OrderSyncClient({ orderId, lang = "hr" }) {
  const t = TEXT[lang] || TEXT.hr;
  const { clearCart } = useCart();
  const [done, setDone] = useState(false);

  useEffect(() => {
    let alive = true;

    (async () => {
      const res = await fetch("/api/orders/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      });

      const json = await res.json();

      // ✅ briši cart tek kad je plaćeno
      if (json?.ok && json?.payment_status === "paid") {
        clearCart?.();
      }

      if (alive) setDone(true);
    })();

    return () => {
      alive = false;
    };
  }, [orderId, clearCart]);

  if (done) return null;

  return <p className="mt-4 text-sm text-neutral-600">{t.finalizing}</p>;
}
