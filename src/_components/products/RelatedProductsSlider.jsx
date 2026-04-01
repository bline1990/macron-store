// src/_components/products/RelatedProductsSlider.jsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const TEXT = {
  hr: {
    recommended: "Preporučeno",
    youMayAlsoLike: "Možda će vam se svidjeti",
    product: "Proizvod",
    view: "Pogledaj",
  },
  en: {
    recommended: "Recommended",
    youMayAlsoLike: "You may also like",
    product: "Product",
    view: "View",
  },
};

function moneyFromStoreProduct(p) {
  const pr = p?.prices;
  if (!pr) return "";
  const minor = Number(pr.price || 0);
  const unit = Number(pr.currency_minor_unit ?? 2);
  const value = minor / Math.pow(10, unit);
  return `${pr.currency_symbol || "€"}${value.toFixed(2)}`;
}

export default function RelatedProductsSlider({
  lang = "hr",
  products = [],
  basePath = "products",
}) {
  const t = TEXT[lang] || TEXT.hr;

  if (!products.length) return null;

  return (
    <div className="mt-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
            {t.recommended}
          </p>
          <h3 className="mt-2 text-2xl font-semibold">{t.youMayAlsoLike}</h3>
        </div>
      </div>

      <div className="mt-6">
        <Swiper
          spaceBetween={14}
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3.2 },
            1280: { slidesPerView: 4.2 },
          }}
        >
          {products.map((p) => {
            const href = `/${lang}/${basePath}/${p.slug}`;
            const img = p?.images?.[0];

            return (
              <SwiperSlide key={p.id}>
                <Link
                  href={href}
                  className="group block border border-neutral-200 rounded-2xl bg-white overflow-hidden hover:border-black transition"
                >
                  <div className="relative aspect-square bg-neutral-50">
                    {img?.src ? (
                      <Image
                        src={img.src}
                        alt={img.alt || p.name || t.product}
                        fill
                        className="object-contain p-6 group-hover:scale-[1.02] transition"
                        sizes="(max-width: 640px) 70vw, (max-width: 1024px) 40vw, 25vw"
                      />
                    ) : null}
                  </div>

                  <div className="p-4">
                    <p className="text-sm font-semibold line-clamp-2">
                      {p.name}
                    </p>

                    <div className="mt-2 flex items-center justify-between gap-3">
                      <p className="text-sm text-neutral-800 font-semibold">
                        {moneyFromStoreProduct(p)}
                      </p>

                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500 group-hover:text-black transition">
                        {t.view}
                      </span>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
}
