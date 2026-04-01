/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useEffect, useState } from "react";
import RelatedProductsSlider from "@/_components/products/RelatedProductsSlider";

export default function GfRelatedProductsSection({
  lang,
  product,
  basePath = "gf-products",
}) {
  const [items, setItems] = useState([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let alive = true;

    if (!product?.id) {
      setDone(true);
      return;
    }

    (async () => {
      try {
        const res = await fetch("/api/gf/products/related", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productId: product.id,
            slug: product.slug, // ✅ dodaj
            limit: 12,
            // categorySlug: "gf-merch" // (nije potrebno jer route već defaulta na env)
          }),
        });

        const json = await res.json();
        if (!alive) return;

        const list = json?.items || json?.products || [];
        setItems(Array.isArray(list) ? list : []);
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

  if (!done) return null;
  if (!items.length) return null;

  return (
    <RelatedProductsSlider lang={lang} products={items} basePath={basePath} />
  );
}
