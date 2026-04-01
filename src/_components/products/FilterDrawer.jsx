"use client";

import { useEffect } from "react";
import FilterSidebar from "./FilterSidebar";

const TEXT = {
  hr: {
    filters: "Filteri",
    close: "Zatvori x",
  },
  en: {
    filters: "Filters",
    close: "Close x",
  },
};

export default function FilterDrawer({ open, onClose, lang }) {
  const t = TEXT[lang];
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-50" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white z-60 shadow-2xl">
        <div className="p-5 border-b border-neutral-200 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-600">
            {t.filters}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold uppercase tracking-wider text-neutral-500 hover:text-black"
          >
            {t.close}
          </button>
        </div>

        <div className="p-5">
          <FilterSidebar mobile onClose={onClose} lang={lang} />
        </div>
      </div>
    </>
  );
}
