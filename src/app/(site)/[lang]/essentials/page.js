// src/app/(site)/[lang]/essentials/page.js
import Link from "next/link";
import Image from "next/image";
import { getDict } from "@/_lib/i18n/config";

function cn(...c) {
  return c.filter(Boolean).join(" ");
}

function JumpLinks({ dict }) {
  const links = [
    { href: "#categories", label: dict?.essentials?.jump?.categories },
    { href: "#how", label: dict?.essentials?.jump?.how },
    { href: "#b2b", label: dict?.essentials?.jump?.b2b },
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

function CategoryCard({ lang, c, dict }) {
  return (
    <Link
      href={`/${lang}/shop?essentials=${encodeURIComponent(c.term)}&page=1#sports`}
      className={cn(
        "group relative overflow-hidden rounded-2xl",
        "border border-black/10 hover:border-black/25",
        "bg-white/85 hover:bg-white",
        "shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.10)]",
        "transition",
      )}
    >
      <div className="relative aspect-16/11 bg-neutral-100">
        <Image
          src={c.image}
          alt={c.title}
          fill
          className="object-cover group-hover:scale-[1.02] transition"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/10 via-black/35 to-black/65" />

        <div className="absolute top-4 left-4">
          <span className="px-3 h-8 inline-flex items-center rounded-full bg-white/90 text-black text-[11px] font-semibold uppercase tracking-[0.18em]">
            {dict?.essentials?.pill || "Essentials"}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold text-neutral-900">{c.title}</h3>
        <p className="mt-2 text-sm text-neutral-600 leading-6">{c.desc}</p>

        <ul className="mt-4 space-y-2 text-sm text-neutral-700">
          {c.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-neutral-900" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-2 text-neutral-900">
          {dict?.commonn?.explore || "Explore"}{" "}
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

  const CATS = [
    {
      key: "bags-backpaks",
      title: dict?.essentials?.cats?.bags?.title,
      desc: dict?.essentials?.cats?.bags?.desc,
      bullets: dict?.essentials?.cats?.bags?.bullets || [],
      image: "/catalog-sports.jpg",
      term: "bags-backpaks",
    },
    {
      key: "base-layers",
      title: dict?.essentials?.cats?.baselayers?.title,
      desc: dict?.essentials?.cats?.baselayers?.desc,
      bullets: dict?.essentials?.cats?.baselayers?.bullets || [],
      image: "/catalog-rugby.jpg",
      term: "base-layers",
    },
    {
      key: "socks",
      title: dict?.essentials?.cats?.socks?.title,
      desc: dict?.essentials?.cats?.socks?.desc,
      bullets: dict?.essentials?.cats?.socks?.bullets || [],
      image: "/catalog-nogomet.jpg",
      term: "socks",
    },
    {
      key: "accessories",
      title: dict?.essentials?.cats?.accessories?.title,
      desc: dict?.essentials?.cats?.accessories?.desc,
      bullets: dict?.essentials?.cats?.accessories?.bullets || [],
      image: "/catalog-sports.jpg",
      term: "accessories",
    },
    {
      key: "recovery",
      title: dict?.essentials?.cats?.recovery?.title,
      desc: dict?.essentials?.cats?.recovery?.desc,
      bullets: dict?.essentials?.cats?.recovery?.bullets || [],
      image: "/catalog-rugby.jpg",
      term: "recovery",
    },
    {
      key: "equipment",
      title: dict?.essentials?.cats?.equipment?.title,
      desc: dict?.essentials?.cats?.equipment?.desc,
      bullets: dict?.essentials?.cats?.equipment?.bullets || [],
      image: "/catalog-sports.jpg",
      term: "equipment",
    },
  ];

  return (
    <main className="relative overflow-hidden bg-white text-neutral-900">
      <div id="top" />

      {/* HERO */}
      <section className="relative border-b border-neutral-200 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/macroon_story.jpg"
            alt={dict?.essentials?.hero?.alt || "Essentials"}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/65 via-black/45 to-white/10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.06),rgba(0,0,0,0.68))]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 py-14 md:py-18 text-white">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.30em] text-white/80">
              {dict?.essentials?.hero?.eyebrow || "Essentials"}
            </p>

            <h1 className="mt-4 text-4xl md:text-6xl font-semibold leading-tight">
              {dict?.essentials?.hero?.title1 || "The details matter"}
              <span className="block text-white/90">
                {dict?.essentials?.hero?.title2 ||
                  "Build your kit with essentials"}
              </span>
            </h1>

            <p className="mt-6 text-sm md:text-base text-white/85 leading-7">
              {dict?.essentials?.hero?.desc ||
                "Everything around the kit: bags, socks, base layers and training add-ons. Designed for athletes, teams and clubs — fast to pick, easy to reorder."}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#categories"
                className={cn(
                  "px-7 py-3.5 rounded-xl",
                  "text-[11px] font-semibold uppercase tracking-[0.18em]",
                  "bg-white text-black border border-white",
                  "hover:bg-transparent hover:text-white transition",
                  "text-center",
                )}
              >
                {dict?.essentials?.hero?.ctaCategories || "Explore categories"}
              </a>

              <Link
                href={`/${lang}/teamwear`}
                className={cn(
                  "px-7 py-3.5 rounded-xl",
                  "text-[11px] font-semibold uppercase tracking-[0.18em]",
                  "border border-white text-white",
                  "hover:bg-white hover:text-black transition",
                  "text-center",
                )}
              >
                {dict?.essentials?.hero?.ctaTeamwear || "Browse Teamwear"}
              </Link>
            </div>
          </div>

          <div className="mt-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75 mb-3">
              {dict?.commonn?.quickNav || "Quick navigation"}
            </p>
            <JumpLinks dict={dict} />
          </div>
        </div>
      </section>

      {/* CATEGORY GRID */}
      <section
        id="categories"
        className="max-w-7xl mx-auto px-5 py-12 md:py-14"
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
              {dict?.essentials?.sectionCats?.eyebrow || "Categories"}
            </p>
            <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
              {dict?.essentials?.sectionCats?.title ||
                "Add essentials in seconds"}
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-neutral-600 leading-6">
              {dict?.essentials?.sectionCats?.desc ||
                "From useful accessories to equipment for everyday training and competition, here you can quickly find products that naturally complement your club and individual sports routine."}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-sm text-neutral-600">
            <span className="font-semibold text-neutral-900">
              {CATS.length}
            </span>
            {dict?.commonn?.categoriesPlaceholder || "categories"}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {CATS.map((c) => (
            <CategoryCard key={c.key} lang={lang} c={c} dict={dict} />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="border-t border-neutral-200 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-5 py-12 md:py-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                {dict?.essentials?.how1?.eyebrow || "Sports essentials"}
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
                {dict?.essentials?.how1?.title ||
                  "Sports accessories for training and matches"}
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-neutral-600 leading-6">
                {dict?.essentials?.how1?.desc ||
                  "From practical accessories to essential sports equipment, this department brings together sports accessories that accompany training, competitions and everyday sports routine - with functionality, quality and the recognizable"}
                <strong> Macron</strong> {lang === "hr" ? "stil" : "style"}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href={`/${lang}/shop`}
                className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black bg-black text-white rounded-xl hover:bg-white hover:text-black transition text-center"
              >
                {dict?.essentials?.how1?.ctaNew ||
                  "Look at the sports equipment"}
              </Link>
              <Link
                href={`/${lang}/club-shop`}
                className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black rounded-xl hover:bg-black hover:text-white transition text-center"
              >
                {dict?.essentials?.how1?.ctaClub || "Go to Club Shop"}
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Info
              title={dict?.essentials?.how1Cards?.c1?.title}
              text={dict?.essentials?.how1Cards?.c1?.text}
            />
            <Info
              title={dict?.essentials?.how1Cards?.c2?.title}
              text={dict?.essentials?.how1Cards?.c2?.text}
            />
            <Info
              title={dict?.essentials?.how1Cards?.c3?.title}
              text={dict?.essentials?.how1Cards?.c3?.text}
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
