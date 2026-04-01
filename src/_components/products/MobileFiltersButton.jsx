"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import FilterDrawer from "./FilterDrawer";

const TEXT = {
  hr: {
    filters: "Filteri",
  },
  en: {
    filters: "Filters",
  },
};

export default function MobileFiltersButton({ lang = "hr" }) {
  const t = TEXT[lang] || TEXT.hr;
  const [open, setOpen] = useState(false);
  const searchParams = useSearchParams();

  const activeCount = useMemo(() => {
    let n = 0;
    if (searchParams.get("gender")) n++;
    if (searchParams.get("sport")) n++;
    if (searchParams.get("size")) n++;
    return n;
  }, [searchParams]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="md:hidden inline-flex items-center gap-2 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black rounded hover:bg-black hover:text-white transition"
      >
        <span>{t.filters}</span>

        {activeCount > 0 && (
          <span className="min-w-5 h-5 px-1.5 rounded-full bg-black text-white text-[10px] font-bold flex items-center justify-center leading-none">
            {activeCount}
          </span>
        )}
      </button>

      <FilterDrawer open={open} onClose={() => setOpen(false)} lang={lang} />
    </>
  );
}
