"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

const TEXT = {
  hr: {
    filters: "Filteri",
    clear: "Očisti",
    granFutbolista: "Gran-Futbolista",
    club: "Klub",
    sport: "Sport",
    essentials: "Dodaci",
    gender: "Spol",
    size: "Veličina",
    viewResults: "Prikaži rezultate",
    all: "Sve",
    men: "Muški",
    women: "Ženski",
    unisex: "Unisex",
    football: "Nogomet",
    running: "Trčanje",
    volleyball: "Odbojka",
    basketball: "Košarka",
    netball: "Netball",
    accessories: "Dodaci",
    bagsBackpacks: "Torbe i ruksaci",
    ball: "Lopte",
    baseLayers: "Base layer",
    equipment: "Oprema",
    recovery: "Recovery",
    socks: "Čarape",
    poloShirt: "Polo majica",
    hoodice: "Hudica",
  },
  en: {
    filters: "Filters",
    clear: "Clear",
    granFutbolista: "Gran-Futbolista",
    club: "Club",
    sport: "Sport",
    essentials: "Essentials",
    gender: "Gender",
    size: "Size",
    viewResults: "View results",
    all: "All",
    men: "Men",
    women: "Women",
    unisex: "Unisex",
    football: "Football",
    running: "Running",
    volleyball: "Volleyball",
    basketball: "Basketball",
    netball: "Netball",
    accessories: "Accessories",
    bagsBackpacks: "Bags & Backpacks",
    ball: "Ball",
    baseLayers: "Base Layers",
    equipment: "Equipment",
    recovery: "Recovery",
    socks: "Socks",
    poloShirt: "Polo shirt",
    hoodice: "Hoodie",
  },
};

function setParam(sp, key, value) {
  if (!value) sp.delete(key);
  else sp.set(key, value);
  sp.set("page", "1");
}

function buildUrl(pathname, sp) {
  const qs = sp.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}

export default function FilterSidebar({
  mobile = false,
  onClose,
  lang = "hr",
}) {
  const t = TEXT[lang] || TEXT.hr;

  const CLUBS = [
    { value: "", label: t.all },
    { value: "kk-cibona", label: "KK Cibona" },
    { value: "kk-split", label: "KK Split" },
    { value: "gnk-dinamo-zagreb", label: "GNK Dinamo Zagreb" },
    { value: "hnk-hajduk-split", label: "HNK Hajduk Split" },
  ];

  const GRAN_FUTBOLISTA = [
    { value: "", label: t.all },
    { value: "polo-shirt", label: t.poloShirt },
    { value: "hoodice", label: t.hoodice },
  ];

  const GENDERS = [
    { value: "", label: t.all },
    { value: "male", label: t.men },
    { value: "female", label: t.women },
    { value: "unisex", label: t.unisex },
  ];

  const SPORTS = [
    { value: "", label: t.all },
    { value: "football", label: t.football },
    { value: "running", label: t.running },
    { value: "volleyball", label: t.volleyball },
    { value: "basketball", label: t.basketball },
    { value: "netball", label: t.netball },
  ];

  const ESSENTIALS = [
    { value: "", label: t.all },
    { value: "accessories", label: t.accessories },
    { value: "bags-backpaks", label: t.bagsBackpacks },
    { value: "ball", label: t.ball },
    { value: "base-layers", label: t.baseLayers },
    { value: "equipment", label: t.equipment },
    { value: "recovery", label: t.recovery },
    { value: "socks", label: t.socks },
  ];

  const SIZES = ["", "XS", "S", "M", "L", "XL", "XXL"];

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const club = searchParams.get("club") || "";
  const gf = searchParams.get("gf") || "";
  const gender = searchParams.get("gender") || "";
  const sport = searchParams.get("sport") || "";
  const size = searchParams.get("size") || "";
  const essentials = searchParams.get("essentials") || "";

  function apply(updater) {
    const sp = new URLSearchParams(searchParams.toString());
    updater(sp);
    const url = buildUrl(pathname, sp);

    startTransition(() => {
      router.replace(url);
    });
  }

  function clearAll() {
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

    onClose?.();
  }

  return (
    <aside className={mobile ? "" : "w-full max-w-65"}>
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-600">
          {t.filters}
        </h3>

        <button
          type="button"
          onClick={clearAll}
          className="text-xs font-semibold uppercase tracking-wider text-neutral-500 hover:text-black disabled:opacity-50"
          disabled={isPending}
        >
          {t.clear}
        </button>
      </div>

      <div className="mt-5 space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
            {t.granFutbolista}
          </p>
          <select
            value={gf}
            onChange={(e) => apply((sp) => setParam(sp, "gf", e.target.value))}
            className="w-full border border-neutral-300 rounded px-3 py-2 text-sm bg-white"
            disabled={isPending}
          >
            {GRAN_FUTBOLISTA.map((c) => (
              <option key={c.value || "all"} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
            {t.club}
          </p>
          <select
            value={club}
            onChange={(e) =>
              apply((sp) => setParam(sp, "club", e.target.value))
            }
            className="w-full border border-neutral-300 rounded px-3 py-2 text-sm bg-white"
            disabled={isPending}
          >
            {CLUBS.map((c) => (
              <option key={c.value || "all"} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
            {t.sport}
          </p>
          <select
            value={sport}
            onChange={(e) =>
              apply((sp) => setParam(sp, "sport", e.target.value))
            }
            className="w-full border border-neutral-300 rounded px-3 py-2 text-sm bg-white"
            disabled={isPending}
          >
            {SPORTS.map((s) => (
              <option key={s.value || "all"} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
            {t.essentials}
          </p>
          <select
            value={essentials}
            onChange={(e) =>
              apply((sp) => setParam(sp, "essentials", e.target.value))
            }
            className="w-full border border-neutral-300 rounded px-3 py-2 text-sm bg-white"
            disabled={isPending}
          >
            {ESSENTIALS.map((e) => (
              <option key={e.value || "all"} value={e.value}>
                {e.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
            {t.gender}
          </p>
          <select
            value={gender}
            onChange={(e) =>
              apply((sp) => setParam(sp, "gender", e.target.value))
            }
            className="w-full border border-neutral-300 rounded px-3 py-2 text-sm bg-white"
            disabled={isPending}
          >
            {GENDERS.map((g) => (
              <option key={g.value || "all"} value={g.value}>
                {g.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
            {t.size}
          </p>
          <select
            value={size}
            onChange={(e) =>
              apply((sp) => setParam(sp, "size", e.target.value))
            }
            className="w-full border border-neutral-300 rounded px-3 py-2 text-sm bg-white"
            disabled={isPending}
          >
            {SIZES.map((sz) => (
              <option key={sz || "all"} value={sz}>
                {sz || t.all}
              </option>
            ))}
          </select>
        </div>

        {mobile && (
          <button
            type="button"
            onClick={() => onClose?.()}
            className="w-full mt-2 text-xs font-semibold uppercase tracking-wider border border-black bg-black text-white py-3 rounded hover:opacity-90 disabled:opacity-60"
            disabled={isPending}
          >
            {t.viewResults}
          </button>
        )}
      </div>
    </aside>
  );
}
