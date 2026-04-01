"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { SORT_OPTIONS } from "@/_lib/sortOptions";

function buildUrl(pathname, sp) {
  const qs = sp.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}

const TEXT = {
  hr: { sort: "Poredati po" },
  en: { sort: "Sort by" },
};

export default function SortDropdown({ lang = "hr" }) {
  const t = TEXT[lang] || TEXT.hr;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const current = searchParams.get("sort") || "newest";

  function onChange(e) {
    const sp = new URLSearchParams(searchParams.toString());
    sp.set("sort", e.target.value);
    sp.set("page", "1"); // reset page on sort

    const url = buildUrl(pathname, sp);

    startTransition(() => {
      router.replace(url);
    });
  }

  return (
    <div className="flex items-center gap-2">
      <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
        {t.sort}
      </label>

      <select
        value={current}
        onChange={onChange}
        disabled={isPending}
        className="border border-neutral-300 rounded px-3 py-2 text-sm bg-white disabled:opacity-60"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label?.[lang]}
          </option>
        ))}
      </select>
    </div>
  );
}
