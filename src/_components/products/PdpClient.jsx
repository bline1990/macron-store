"use client";

import { useRef, useState } from "react";
import ProductOptions from "./ProductOptions";
import AddToCartPanel from "./AddToCartPanel";
import StickyAddToCartBar from "./StickyAddToCartBar";
import RelatedProductsSection from "./RelatedProductsSection";

export default function PdpClient({ lang, product, options = [] }) {
  const [picked, setPicked] = useState(null);
  const ctaRef = useRef(null);

  return (
    <>
      <ProductOptions options={options} value={picked} onChange={setPicked} />

      {/* ✅ sad radi jer je RelatedProductsSection client + fetcha preko API-ja */}
      <RelatedProductsSection
        lang={lang}
        product={product}
        basePath="products"
      />

      <AddToCartPanel
        ref={ctaRef}
        product={product}
        picked={picked}
        lang={lang}
      />
      <StickyAddToCartBar
        product={product}
        picked={picked}
        anchorRef={ctaRef}
        lang={lang}
      />
    </>
  );
}
