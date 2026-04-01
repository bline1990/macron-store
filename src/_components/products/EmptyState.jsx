"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

const TEXT = {
  hr: {
    title: "Nema rezultata",
    subtitle: "Pokušaj ukloniti neke filtere ili promijeniti odabir.",
    heading: "Nijedan proizvod ne odgovara odabranim filterima",
    clearFilters: "Ukloni filtere",
    backToTop: "Povratak na vrh",
  },
  en: {
    title: "No results",
    subtitle: "Try removing some filters or changing your selection.",
    heading: "Nothing matched your filters",
    clearFilters: "Clear filters",
    backToTop: "Back to top",
  },
};

function buildUrl(pathname, sp) {
  const qs = sp.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}

export default function EmptyState({ lang = "hr", title, subtitle }) {
  const t = TEXT[lang] || TEXT.hr;

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  function clearFilters() {
    const sp = new URLSearchParams(searchParams.toString());
    sp.delete("club");
    sp.delete("gf");
    sp.delete("gender");
    sp.delete("sport");
    sp.delete("size");
    sp.delete("essentials");
    sp.set("page", "1");

    const url = buildUrl(pathname, sp);

    startTransition(() => {
      router.replace(url);
    });
  }

  return (
    <div className="border border-neutral-200 rounded-lg bg-white p-10 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500">
        {title || t.title}
      </p>

      <h2 className="mt-3 text-2xl font-semibold text-neutral-900">
        {t.heading}
      </h2>

      <p className="mt-2 text-sm text-neutral-600">{subtitle || t.subtitle}</p>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={clearFilters}
          disabled={isPending}
          className="px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] border border-black bg-black text-white rounded hover:opacity-90 disabled:opacity-60"
        >
          {t.clearFilters}
        </button>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] border border-black rounded hover:bg-black hover:text-white transition"
        >
          {t.backToTop}
        </button>
      </div>
    </div>
  );
}
