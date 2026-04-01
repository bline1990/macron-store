/* eslint-disable react-hooks/exhaustive-deps */
// src/_components/products/RelatedProductsSection.jsx
"use client";

import { useEffect, useState } from "react";
import RelatedProductsSlider from "./RelatedProductsSlider";

export default function RelatedProductsSection({ lang, product, basePath }) {
  const [items, setItems] = useState([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        const res = await fetch("/api/products/related", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productId: product.id,
            categorySlug: product?.categories?.[0]?.slug || "",
            limit: 12,
          }),
        });
        const json = await res.json();
        const items = json?.ok ? json.items : [];
        if (!alive) return;

        if (json?.ok) setItems(Array.isArray(json.items) ? json.items : []);
        setDone(true);
      } catch {
        if (!alive) return;
        setDone(true);
      }
    })();

    return () => {
      alive = false;
    };
  }, [product?.id]);

  if (!done) return null; // ili skeleton ako želiš
  return (
    <RelatedProductsSlider lang={lang} products={items} basePath={basePath} />
  );
}
