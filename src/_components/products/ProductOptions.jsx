"use client";

import { useMemo, useState } from "react";
import SizeGuideModal from "./SizeGuideModal";

const TEXT = {
  hr: {
    size: "Veličina",
    sizeGuide: "Vodič za veličine",
  },
  en: {
    size: "Size",
    sizeGuide: "Size guide",
  },
};

export default function ProductOptions({
  lang = "hr",
  product,
  options = [],
  value,
  onChange,
}) {
  const t = TEXT[lang] || TEXT.hr;
  const [guideOpen, setGuideOpen] = useState(false);

  const sizes = useMemo(() => {
    if (Array.isArray(options) && options.length) {
      return options.map((o) => ({
        size: o.size,
        in_stock: !!o.in_stock,
        option: o,
      }));
    }

    const attrs = Array.isArray(product?.attributes) ? product.attributes : [];
    const sizeAttr =
      attrs.find(
        (a) => String(a?.taxonomy || "").toLowerCase() === "pa_size",
      ) || attrs.find((a) => String(a?.name || "").toLowerCase() === "size");

    const terms = Array.isArray(sizeAttr?.terms) ? sizeAttr.terms : [];
    const fromWoo = terms
      .map((t) => (t?.name ? String(t.name) : ""))
      .filter(Boolean);

    return (fromWoo.length ? fromWoo : ["XS", "S", "M", "L", "XL", "XXL"]).map(
      (s) => ({
        size: s,
        in_stock: true,
        option: { size: s, in_stock: true },
      }),
    );
  }, [options, product]);

  const selected = value?.size || "";

  function pick(opt) {
    onChange?.(opt);
  }

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
          {t.size}
        </p>

        <button
          type="button"
          onClick={() => setGuideOpen(true)}
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-600 hover:underline"
        >
          {t.sizeGuide}
        </button>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2">
        {sizes.map(({ size, in_stock, option }) => {
          const active = selected === size;

          return (
            <button
              key={size}
              type="button"
              disabled={!in_stock}
              onClick={() => pick(option)}
              className={[
                "border rounded-md py-2 text-sm transition",
                active
                  ? "border-black bg-black text-white"
                  : "border-neutral-300 hover:border-black hover:bg-neutral-50",
                !in_stock && "opacity-40 cursor-not-allowed line-through",
              ].join(" ")}
            >
              {size}
            </button>
          );
        })}
      </div>

      <SizeGuideModal
        lang={lang}
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
      />
    </div>
  );
}
