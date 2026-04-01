"use client";

// src/_components/gf/GfPdpClient.jsx
import { useRef, useState } from "react";
import ProductOptions from "../products/ProductOptions";
import GfRelatedProductsSection from "./GfRelatedProductsSection";
import GfAddToCartPanel from "./GfAddToCartPanel";
import StickyGfAddToCartBar from "./StickyAddToCartBar";

export default function GfPdpClient({ lang, product, options = [] }) {
  const [picked, setPicked] = useState(null);
  const ctaRef = useRef(null);

  return (
    <>
      <ProductOptions
        product={product}
        options={options}
        value={picked}
        onChange={setPicked}
      />

      {/* ✅ GF related: only gf-merch */}
      <GfRelatedProductsSection lang={lang} product={product} />

      <GfAddToCartPanel ref={ctaRef} product={product} picked={picked} />

      <StickyGfAddToCartBar
        lang={lang}
        product={product}
        picked={picked}
        anchorRef={ctaRef}
      />
    </>
  );
}
