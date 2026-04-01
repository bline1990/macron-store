"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

function buildUrl(pathname, sp) {
  const qs = sp.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}

function Chip({ label, onRemove, disabled }) {
  return (
    <button
      type="button"
      onClick={onRemove}
      disabled={disabled}
      className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-neutral-300 text-xs font-semibold hover:border-black transition disabled:opacity-60"
    >
      <span className="text-neutral-800">{label}</span>
      <span className="text-neutral-500">✕</span>
    </button>
  );
}

export default function ActiveFiltersBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const gender = searchParams.get("gender");
  const sport = searchParams.get("sport");
  const size = searchParams.get("size");
  const jnrEssentials = searchParams.get("jnrEssentials");

  const chips = [
    gender ? { key: "gender", label: `Gender: ${gender}` } : null,
    sport ? { key: "sport", label: `Sport: ${sport}` } : null,
    size ? { key: "size", label: `Size: ${size}` } : null,
    jnrEssentials
      ? { key: "jnrEssentials", label: `JNR Essentials: ${jnrEssentials}` }
      : null,
  ].filter(Boolean);

  if (chips.length === 0) return null;

  function remove(key) {
    const sp = new URLSearchParams(searchParams.toString());
    sp.delete(key);
    sp.set("page", "1");

    const url = buildUrl(pathname, sp);

    startTransition(() => {
      router.replace(url);
    });
  }

  function clearAll() {
    const sp = new URLSearchParams(searchParams.toString());
    sp.delete("gender");
    sp.delete("sport");
    sp.delete("size");
    sp.set("page", "1");
    sp.delete("jnrEssentials");

    const url = buildUrl(pathname, sp);

    startTransition(() => {
      router.replace(url);
    });
  }

  return (
    <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
      <div className="flex flex-wrap gap-2">
        {chips.map((c) => (
          <Chip
            key={c.key}
            label={c.label}
            onRemove={() => remove(c.key)}
            disabled={isPending}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={clearAll}
        disabled={isPending}
        className="text-xs font-semibold uppercase tracking-wider text-neutral-500 hover:text-black disabled:opacity-50"
      >
        Clear all
      </button>
    </div>
  );
}
