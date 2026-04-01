"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

function toSrc(img) {
  if (!img) return "";
  if (typeof img === "string") return img;
  if (typeof img === "object" && typeof img.src === "string") return img.src;
  if (typeof img === "object" && typeof img.url === "string") return img.url;
  return "";
}

function toAlt(img, fallback = "") {
  if (!img) return fallback;
  if (typeof img === "object" && typeof img.alt === "string") return img.alt;
  return fallback;
}

export default function ProductGallery({ images = [] }) {
  const list = useMemo(() => {
    const arr = Array.isArray(images) ? images : [];
    // izbaci prazne
    return arr.filter((x) => Boolean(toSrc(x)));
  }, [images]);

  const [activeIdx, setActiveIdx] = useState(0);

  const active = list[activeIdx] || list[0] || "/placeholder-product1.jpg";
  const activeSrc = toSrc(active) || "/placeholder-product1.jpg";
  const activeAlt = toAlt(active, "");

  return (
    <div>
      {/* MAIN IMAGE */}
      <div className="relative aspect-4/5 bg-neutral-100 rounded-lg overflow-hidden">
        <Image
          src={activeSrc}
          alt={activeAlt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
      </div>

      {/* THUMBS */}
      {list.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-3">
          {list.slice(0, 10).map((img, idx) => {
            const src = toSrc(img);
            const alt = toAlt(img, "");
            const isActive = idx === activeIdx;

            return (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={[
                  "relative aspect-square rounded-md overflow-hidden border transition",
                  isActive
                    ? "border-black"
                    : "border-neutral-200 hover:border-neutral-400",
                ].join(" ")}
                aria-label={`Image ${idx + 1}`}
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  className="object-cover"
                  sizes="120px"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
