"use client";

import { useEffect } from "react";
import Image from "next/image";

export default function ImageLightbox({ open, src, alt = "", onClose }) {
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/80 z-200" onClick={onClose} />

      <div
        className="fixed inset-0 z-210 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Image preview"
      >
        <div className="relative w-full max-w-4xl">
          <button
            type="button"
            onClick={onClose}
            className="absolute -top-10 right-0 text-white/80 hover:text-white text-xs uppercase tracking-[0.18em] font-semibold"
          >
            Close ✕
          </button>

          <div className="relative w-full aspect-4/5 md:aspect-16/10 bg-black rounded-xl overflow-hidden">
            <Image src={src} alt={alt} fill className="object-contain" />
          </div>
        </div>
      </div>
    </>
  );
}
