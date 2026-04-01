import Link from "next/link";
import Image from "next/image";

import ProductGrid from "@/_components/products/ProductGrid";
import { getProducts } from "@/_lib/products/getProducts";
import { getDict } from "@/_lib/i18n/config";

function cn(...c) {
  return c.filter(Boolean).join(" ");
}

function JumpLinks({ dict }) {
  const links = [
    { href: "#featured", label: dict.teamwear.jump.featured },
    { href: "#sports", label: dict.teamwear.jump.sports },
    { href: "#how-it-works", label: dict.teamwear.jump.how },
    { href: "#b2b", label: dict.teamwear.jump.b2b },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          className={cn(
            "inline-flex items-center justify-center",
            "h-10 px-4 rounded-full",
            "border border-white/20 text-white/90",
            "bg-white/10 hover:bg-white/15 hover:border-white/30",
            "text-[11px] font-semibold uppercase tracking-[0.18em]",
            "transition",
          )}
        >
          {l.label}
        </a>
      ))}
    </div>
  );
}

function SportCard({ lang, s, dict }) {
  return (
    <Link
      href={`/${lang}${s.href}#sports`}
      className={cn(
        "group relative overflow-hidden rounded-2xl",
        "border border-black/10 hover:border-black/25",
        "bg-white/80 hover:bg-white",
        "shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.10)]",
        "transition",
      )}
    >
      <div className="relative aspect-16/11 bg-neutral-100">
        <Image
          src={s.image}
          alt={s.title}
          fill
          className="object-cover group-hover:scale-[1.02] transition"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/10 via-black/30 to-black/55" />
        <div className="absolute top-4 left-4">
          <span className="px-3 h-8 inline-flex items-center rounded-full bg-white/90 text-black text-[11px] font-semibold uppercase tracking-[0.18em]">
            {dict.teamwear.card.eyebrow}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold">{s.title}</h3>
        <p className="mt-2 text-sm text-neutral-600">{s.desc}</p>

        <ul className="mt-4 space-y-2 text-sm text-neutral-700">
          {s.bullets.map((b) => (
            <li key={b} className="flex gap-2">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-neutral-900" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] inline-flex gap-2">
          {dict.teamwear.card.explore}
          <span className="group-hover:translate-x-0.5 transition">→</span>
        </div>
      </div>
    </Link>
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

  const SPORTS = [
    {
      key: "football",
      title: dict.teamwear.sports.football,
      desc: dict.teamwear.sportsCards.football.desc,
      bullets: [
        dict.teamwear.sportsCards.football.b1,
        dict.teamwear.sportsCards.football.b2,
        dict.teamwear.sportsCards.football.b3,
      ],
      image: "/catalog-nogomet.jpg",
      href: "/shop?sport=football",
    },
    {
      key: "basketball",
      title: dict.teamwear.sports.basketball,
      desc: dict.teamwear.sportsCards.basketball.desc,
      bullets: [
        dict.teamwear.sportsCards.basketball.b1,
        dict.teamwear.sportsCards.basketball.b2,
        dict.teamwear.sportsCards.basketball.b3,
      ],
      image: "/catalog-sports.jpg",
      href: "/shop?sport=basketball",
    },
    {
      key: "volleyball",
      title: dict.teamwear.sports.volleyball,
      desc: dict.teamwear.sportsCards.volleyball.desc,
      bullets: [
        dict.teamwear.sportsCards.volleyball.b1,
        dict.teamwear.sportsCards.volleyball.b2,
        dict.teamwear.sportsCards.volleyball.b3,
      ],
      image: "/catalog-sports.jpg",
      href: "/shop?sport=volleyball",
    },
    {
      key: "running",
      title: dict.teamwear.sports.running,
      desc: dict.teamwear.sportsCards.running.desc,
      bullets: [
        dict.teamwear.sportsCards.running.b1,
        dict.teamwear.sportsCards.running.b2,
        dict.teamwear.sportsCards.running.b3,
      ],
      image: "/catalog-rugby.jpg",
      href: "/shop?sport=running",
    },
  ];

  let featured = [];
  try {
    const res = await getProducts({
      page: 1,
      perPage: 8,
      filters: { categorySlug: "teamwear" },
    });
    featured = res?.items || [];
  } catch {}

  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative border-b overflow-hidden">
        <Image
          src="/macron-store.png"
          alt="SNR Teamwear"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative max-w-7xl mx-auto px-5 py-16 text-white">
          <p className="text-[11px] uppercase tracking-[0.30em] text-white/80">
            {dict.teamwear.hero.eyebrow}
          </p>

          <h1 className="mt-4 max-w-5xl text-4xl md:text-6xl font-semibold leading-[1.05]">
            <span className="inline">{dict.teamwear.hero.title_1}</span>{" "}
            <span className="inline">{dict.teamwear.hero.title_2}</span>
          </h1>

          <h1 className="mt-4 block max-w-5xl md:text-6xl font-semibold leading-[1.05]">
            {dict.teamwear.hero.title_3}
          </h1>

          <p className="mt-6 block max-w-2xl text-white/85 text-sm md:text-base leading-7">
            {dict.teamwear.hero.text}
          </p>

          <div className="mt-10">
            <JumpLinks dict={dict} />
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section id="featured" className="max-w-7xl mx-auto px-5 py-14">
        {featured.length ? (
          <ProductGrid lang={lang} products={featured} />
        ) : (
          <p className="text-sm text-neutral-600">
            {dict.teamwear.featured.empty_title_prefix}{" "}
            <b>{dict.teamwear.featured.empty_title_category}</b>
            {dict.teamwear.featured.empty_title_suffix}
          </p>
        )}
      </section>

      {/* SPORTS */}
      <section id="sports" className="max-w-7xl mx-auto px-5 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {SPORTS.map((s) => (
            <SportCard key={s.key} lang={lang} s={s} dict={dict} />
          ))}
        </div>
      </section>

      <section
        id="how-it-works"
        className="border-t border-neutral-200 bg-neutral-50"
      >
        <div className="max-w-7xl mx-auto px-5 py-12 md:py-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                {dict?.essentials?.how?.eyebrow || "Sports teamwear"}
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
                {dict?.essentials?.how?.title || "Training and match clothing"}
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-neutral-600 leading-6">
                {dict?.essentials?.how?.desc ||
                  "In this section, find Macron sportswear for clubs, teams and individual customers - from jerseys and tracksuits to T-shirts, hoodies and jackets, with recognizable quality and a modern sporty look."}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href={`/${lang}/shop`}
                className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black bg-black text-white rounded-xl hover:bg-white hover:text-black transition text-center"
              >
                {dict?.essentials?.how?.ctaNew || "Look at the clothes"}
              </Link>
              <Link
                href={`/${lang}/club-shop`}
                className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black rounded-xl hover:bg-black hover:text-white transition text-center"
              >
                {dict?.essentials?.how?.ctaClub || "Go to Club Shop"}
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Info
              title={dict?.essentials?.howCards?.c1?.title}
              text={dict?.essentials?.howCards?.c1?.text}
            />
            <Info
              title={dict?.essentials?.howCards?.c2?.title}
              text={dict?.essentials?.howCards?.c2?.text}
            />
            <Info
              title={dict?.essentials?.howCards?.c3?.title}
              text={dict?.essentials?.howCards?.c3?.text}
            />
          </div>
        </div>
      </section>

      {/* B2B STRIP */}
      <section id="b2b" className="border-t border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-5 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
            <div className="border border-neutral-200 rounded-2xl bg-white p-7 shadow-[0_10px_25px_rgba(0,0,0,0.05)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                {dict?.essentials?.b2b?.eyebrow || "B2B ordering"}
              </p>
              <h3 className="mt-2 text-xl font-semibold">
                {dict?.teamwear?.b2b?.title ||
                  "Club accounts unlock faster ordering and tailored pricing"}
              </h3>
              <p className="mt-3 text-sm text-neutral-700 leading-6">
                {dict?.teamwear?.b2b?.text ||
                  "Registered clubs and organizations can access structured ordering, tailored pricing and a cleaner purchasing flow. Once logged in, your team can browse products faster and place repeat orders with less admin work."}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link
                  href={`/${lang}/auth/login`}
                  className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black bg-black text-white rounded-xl hover:bg-white hover:text-black transition text-center"
                >
                  {dict?.teamwear?.b2b?.cta_offer || "Sign in for club pricing"}
                </Link>

                <Link
                  href={`/${lang}/shop`}
                  className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black rounded-xl hover:bg-black hover:text-white transition text-center"
                >
                  {dict?.teamwear?.b2b?.cta_add || "Shop products"}
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                {dict?.essentials?.check?.title || "Quick checklist"}
              </p>
              <p className="mt-2 text-sm text-neutral-700 leading-6">
                {dict?.essentials?.check?.subtitle ||
                  "Typical add-ons for teams:"}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-neutral-700">
                {(dict?.essentials?.check?.bullets || []).map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-neutral-900" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <a
              href="#top"
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500 hover:text-black transition"
            >
              {dict?.commonn?.backToTop || "Back to top ↑"}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
