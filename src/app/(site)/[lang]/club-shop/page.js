// src/app/(site)/[lang]/club-shop/page.js
import Link from "next/link";
import Image from "next/image";
import { getDict } from "@/_lib/i18n/config";

function cn(...c) {
  return c.filter(Boolean).join(" ");
}

function t(dict, key, fallback = "") {
  return key.split(".").reduce((a, k) => a?.[k], dict) ?? fallback;
}

// ✅ Placeholder clubs (zamijeni pravim kad dođe Woo / ERP)
const CLUBS = [
  { name: "GNK Dinamo Zagreb", slug: "gnk-dinamo-zagreb" },
  { name: "HNK Hajduk Split", slug: "hnk-hajduk-split" },
  { name: "NK Istra 1961", slug: "nk-istra-1961" },
  { name: "KK Cibona", slug: "kk-cibona" },
  { name: "OK Mladost", slug: "ok-mladost" },
  { name: "RK Zagreb", slug: "rk-zagreb" },
  { name: "ŽNK Split", slug: "znk-split" },
];

function normalizeLetter(s) {
  const tt = String(s || "").trim();
  if (!tt) return "#";
  const ch = tt[0].toUpperCase();

  const map = { Ž: "Ž", Č: "Č", Ć: "Ć", Š: "Š", Đ: "Đ" };
  if (map[ch]) return map[ch];

  if (ch >= "A" && ch <= "Z") return ch;
  return "#";
}

function groupByLetter(items) {
  const groups = new Map();
  for (const it of items) {
    const letter = normalizeLetter(it?.name);
    if (!groups.has(letter)) groups.set(letter, []);
    groups.get(letter).push(it);
  }

  const special = ["Č", "Ć", "Đ", "Š", "Ž"];
  const order = (l) => {
    if (l === "#") return 999;
    const idx = special.indexOf(l);
    if (idx >= 0) return 200 + idx;
    return l.charCodeAt(0);
  };

  const letters = [...groups.keys()].sort((a, b) => order(a) - order(b));

  for (const l of letters) {
    groups.get(l).sort((a, b) => a.name.localeCompare(b.name, "hr"));
  }

  return { letters, groups };
}

function JumpPills({ letters }) {
  return (
    <div className="flex flex-wrap gap-2">
      {letters.map((l) => (
        <a
          key={l}
          href={`#letter-${encodeURIComponent(l)}`}
          className={cn(
            "inline-flex items-center justify-center",
            "min-w-9 h-9 px-3 rounded-full",
            "border border-white/20 text-white/90",
            "bg-white/10 hover:bg-white/15 hover:border-white/30",
            "text-[11px] font-semibold uppercase tracking-[0.18em]",
            "transition",
          )}
        >
          {l}
        </a>
      ))}
    </div>
  );
}

function ClubCard({ lang, club, dict }) {
  return (
    <Link
      href={
        club?.slug
          ? `/${lang}/shop?club=${encodeURIComponent(club.slug)}`
          : `/${lang}/category`
      }
      className={cn(
        "group relative overflow-hidden rounded-2xl",
        "min-h-55 p-6 flex flex-col",
        "border border-black/10 bg-white/85",
        "shadow-[0_10px_30px_rgba(0,0,0,0.06)]",
        "hover:bg-white hover:border-black/25",
        "hover:-translate-y-0.5 hover:shadow-[0_18px_50px_rgba(0,0,0,0.12)]",
        "transition duration-300",
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300">
        <div className="absolute -inset-24 bg-linear-to-tr from-black/0 via-black/6 to-black/0 rotate-12" />
      </div>

      <div className="absolute inset-0 pointer-events-none bg-linear-to-b from-white via-white to-transparent opacity-70" />
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-black/4.5 blur-3xl opacity-0 group-hover:opacity-100 transition duration-300" />

      <div className="relative flex flex-col h-full">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
          {t(dict, "clubShop.card.kicker", "Club collection")}
        </p>

        <h3 className="mt-3 text-lg md:text-xl font-semibold text-neutral-900 leading-snug">
          {club.name}
        </h3>

        <p className="mt-2 text-sm text-neutral-600 leading-6 max-w-[52ch]">
          {t(
            dict,
            "clubShop.card.desc",
            "Match kits, training gear and fanwear — curated for this club.",
          )}
        </p>

        <div className="mt-auto pt-5 inline-flex items-center justify-between gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-900">
            {t(dict, "common.explore", "Explore")}
          </span>

          <span
            className={cn(
              "inline-flex items-center justify-center",
              "w-9 h-9 rounded-full",
              "border border-black/10 bg-white",
              "shadow-[0_8px_18px_rgba(0,0,0,0.06)]",
              "group-hover:border-black/25 group-hover:translate-x-0.5",
              "transition duration-300",
            )}
            aria-hidden="true"
          >
            →
          </span>
        </div>
      </div>
    </Link>
  );
}

function FeatureRow({ dict }) {
  const items = [
    {
      t: t(dict, "clubShop.features.one.title", "Built for winners"),
      d: t(
        dict,
        "clubShop.features.one.desc",
        "Every collection is curated for performance, identity and club pride.",
      ),
    },
    {
      t: t(dict, "clubShop.features.two.title", "B2B ready"),
      d: t(
        dict,
        "clubShop.features.two.desc",
        "Clubs get tiered pricing and tailored offers after login (placeholder).",
      ),
    },
    {
      t: t(dict, "clubShop.features.three.title", "Find your club fast"),
      d: t(
        dict,
        "clubShop.features.three.desc",
        "A–Ž navigation + clean sections. Two clicks to the right kit.",
      ),
    },
  ];

  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
      {items.map((it) => (
        <div
          key={it.t}
          className={cn(
            "relative overflow-hidden rounded-2xl",
            "border border-white/15 bg-black/25",
            "backdrop-blur-sm",
            "p-5",
          )}
        >
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.16),transparent_60%)]" />
          <div className="relative">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/85">
              {it.t}
            </p>
            <p className="mt-2 text-sm text-white/80 leading-6">{it.d}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function TopButton({ dict }) {
  return (
    <a
      href="#top"
      className={cn(
        "fixed bottom-5 right-5 z-40",
        "rounded-full px-4 h-11 inline-flex items-center gap-2",
        "bg-black text-white border border-white/15",
        "shadow-[0_12px_30px_rgba(0,0,0,0.25)]",
        "hover:bg-neutral-900 hover:border-white/25 transition",
        "text-[11px] font-semibold uppercase tracking-[0.18em]",
      )}
      aria-label={t(dict, "common.backToTop", "Back to top")}
    >
      ↑ {t(dict, "common.top", "Top")}
    </a>
  );
}

function Info({ title, text }) {
  return (
    <div className="border border-neutral-200 rounded-2xl bg-white p-6 shadow-[0_10px_25px_rgba(0,0,0,0.05)]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
        {title}
      </p>
      <p className="mt-3 text-sm text-neutral-700 leading-6">{text}</p>
    </div>
  );
}

export default async function Page({ params }) {
  const { lang } = await params;
  const dict = await getDict(lang);

  const { letters, groups } = groupByLetter(CLUBS);

  return (
    <main className="relative overflow-hidden bg-white text-neutral-900">
      <div id="top" />

      {/* HERO */}
      <section className="relative border-b border-neutral-200 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/club_image.jpg"
            alt={t(dict, "clubShop.meta.title", "Club Shop")}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/75 via-black/65 to-white/10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.05),rgba(0,0,0,0.65))]" />
        </div>

        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="relative w-130 h-130 opacity-[0.06]">
            <Image
              src="/macron-zagreb-logo.jpg"
              alt=""
              fill
              className="object-contain"
              sizes="520px"
              priority={false}
            />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-5 py-14 md:py-18 text-white">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.30em] text-white/80">
              {t(dict, "clubShop.hero.kicker", "Club shop")}
            </p>

            <h1 className="mt-4 text-4xl md:text-6xl font-semibold leading-tight">
              {t(dict, "clubShop.hero.title", "Built for champions.")}
              <span className="block text-white/90">
                {t(
                  dict,
                  "clubShop.hero.subtitle",
                  "Find your club. Wear the identity.",
                )}
              </span>
            </h1>

            <p className="mt-6 text-sm md:text-base text-white/85 leading-7">
              {t(
                dict,
                "clubShop.hero.desc",
                "Official club collections — curated kits, training gear and fanwear. Navigate A–Ž and reach your club in seconds. (Placeholder data — Woo comes next.)",
              )}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#clubs"
                className={cn(
                  "px-7 py-3.5 rounded-xl",
                  "text-[11px] font-semibold uppercase tracking-[0.18em]",
                  "bg-white text-black border border-white",
                  "hover:bg-transparent hover:text-white transition",
                  "text-center",
                )}
              >
                {t(dict, "clubShop.hero.ctaBrowse", "Browse clubs")}
              </a>

              <Link
                href={`/${lang}/shop`}
                className={cn(
                  "px-7 py-3.5 rounded-xl",
                  "text-[11px] font-semibold uppercase tracking-[0.18em]",
                  "border border-white text-white",
                  "hover:bg-white hover:text-black transition",
                  "text-center",
                )}
              >
                {t(dict, "common.shopNewArrivals", "Shop new arrivals")}
              </Link>
            </div>
          </div>

          <div className="mt-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75 mb-3">
              {t(dict, "clubShop.hero.jumpToLetter", "Jump to letter")}
            </p>
            <JumpPills letters={letters} />
          </div>

          <FeatureRow dict={dict} />
        </div>
      </section>

      {/* CONTENT */}
      <section id="clubs" className="relative px-5 py-12 md:py-14">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(0,0,0,0.04),transparent_55%)]" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,rgba(0,0,0,0.035),transparent_55%)]" />

        <div className="mx-auto w-full max-w-5xl xl:max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-white/80 backdrop-blur-sm shadow-[0_18px_50px_rgba(0,0,0,0.06)]">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="relative w-130 h-130 opacity-[0.055]">
                <Image
                  src="/macron-zagreb-logo.jpg"
                  alt=""
                  fill
                  className="object-contain"
                  sizes="520px"
                  priority={false}
                />
              </div>
            </div>

            <div className="relative px-6 md:px-10 py-10 md:py-12">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <div className="max-w-3xl">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                    {t(dict, "clubShop.directory.kicker", "A–Ž directory")}
                  </p>
                  <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-neutral-900">
                    {t(
                      dict,
                      "clubShop.directory.title",
                      "Choose your club and start shopping",
                    )}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm text-neutral-600 leading-6">
                    {t(
                      dict,
                      "clubShop.directory.desc",
                      "Clubs are listed alphabetically for instant navigation. Each club page will later be powered by Woo categories + ERP stock and pricing.",
                    )}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 text-sm text-neutral-600">
                  <span className="font-semibold text-neutral-900">
                    {CLUBS.length}
                  </span>
                  {t(
                    dict,
                    "clubShop.directory.countSuffix",
                    "clubs (placeholder)",
                  )}
                </div>
              </div>

              <div className="mt-10 space-y-12">
                {letters.map((letter) => {
                  const list = groups.get(letter) || [];
                  if (!list.length) return null;

                  return (
                    <div
                      key={letter}
                      id={`letter-${letter}`}
                      className="scroll-mt-28"
                    >
                      <div className="flex items-end justify-between gap-6">
                        <div className="flex items-end gap-4">
                          <div
                            className={cn(
                              "w-12 h-12 rounded-2xl",
                              "border border-neutral-200 bg-white",
                              "flex items-center justify-center",
                              "shadow-[0_10px_25px_rgba(0,0,0,0.06)]",
                            )}
                          >
                            <span className="text-lg font-semibold text-neutral-900">
                              {letter}
                            </span>
                          </div>

                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                              {t(
                                dict,
                                "clubShop.directory.clubsLabel",
                                "Clubs",
                              )}
                            </p>
                            <h3 className="mt-1 text-lg md:text-xl font-semibold text-neutral-900">
                              {list.length}{" "}
                              {t(dict, "clubShop.directory.clubWord", "club")}
                              {list.length === 1 ? "" : "s"}
                            </h3>
                          </div>
                        </div>

                        <a
                          href="#top"
                          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500 hover:text-black transition"
                        >
                          {t(dict, "common.backToTop", "Back to top")} ↑
                        </a>
                      </div>

                      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {list.map((club) => (
                          <ClubCard
                            key={club.slug}
                            lang={lang}
                            club={club}
                            dict={dict}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-5 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Info
              title={t(
                dict,
                "clubShop.cta.one.title",
                "For clubs & organizations",
              )}
              text={t(
                dict,
                "clubShop.cta.one.desc",
                "Request B2B pricing and tailored offers (placeholder) — built for volume ordering.",
              )}
            />
            <Info
              title={t(dict, "clubShop.cta.two.title", "Authentic Macron gear")}
              text={t(
                dict,
                "clubShop.cta.two.desc",
                "Official collections. Consistent sizing, premium materials, performance-first design.",
              )}
            />
            <Info
              title={t(dict, "clubShop.cta.three.title", "Fast navigation")}
              text={t(
                dict,
                "clubShop.cta.three.desc",
                "A–Ž jump + clean sections. Built to get users to the right kit without friction.",
              )}
            />
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Link
              href={`/${lang}/teamwear`}
              className="px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black bg-black text-white rounded-xl hover:bg-white hover:text-black transition text-center"
            >
              {t(dict, "common.browseTeamwear", "Browse Teamwear")}
            </Link>

            <Link
              href={`/${lang}/essentials`}
              className="px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black rounded-xl hover:bg-black hover:text-white transition text-center"
            >
              {t(dict, "common.browseEssentials", "Browse Essentials")}
            </Link>
          </div>
        </div>
      </section>

      <TopButton dict={dict} />
    </main>
  );
}
