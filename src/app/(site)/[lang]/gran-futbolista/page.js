// src/app/(site)/[lang]/gran-futbolista/page.js
import CampSignupForm from "@/_components/gran-futbolista/CampSignupForm";
import Image from "next/image";
import Link from "next/link";
import { getDict } from "@/_lib/i18n/config";

function cn(...c) {
  return c.filter(Boolean).join(" ");
}

function richText(template, vars) {
  return String(template || "").replace(/\{(\w+)\}/g, (_, k) =>
    vars?.[k] != null ? String(vars[k]) : "",
  );
}

export default async function Page({ params }) {
  const { lang } = await params;
  const dict = await getDict(lang);
  const t = dict?.granFutbolista;

  // "DATA" (datumi/cijena) može ostati ovdje ili kasnije iz CMS-a
  const CAMP = {
    date:
      lang === "hr" ? "30. lipnja – 4. srpnja, 2026" : "30 June – 4 July, 2026",
    location: "Novigrad i Rovinj",
    hours: "8:00 – 18:00",
    price: "230€",
    age: "7–15",
  };

  const VIDEO_URL = "/gf-camp-video.mp4";

  // ✅ GF MERCH grid (druga firma) -> vodi na GF shop / GF proizvode
  // Ako želiš “prefilter”, ostavi query param "gf="
  const PRODUCTS = [
    {
      img: "/gran-futbolista-7.png",
      href: (l) => ` /${l}/gf-shop?gf=polo-shirt`,
    },
    {
      img: "/gran-futbolista-8.png",
      href: (l) => ` /${l}/gf-shop?gf=hoodice`,
    },
    {
      img: "/gran-futbolista-9.png",
      href: (l) => `/${l}/gf-shop`,
    },
  ].map((p, idx) => ({
    ...p,
    title: t?.products?.items?.[idx]?.title,
    desc: t?.products?.items?.[idx]?.desc,
    badge: t?.products?.items?.[idx]?.badge,
  }));

  return (
    <main className="bg-white text-neutral-900">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-neutral-200">
        <div className="absolute inset-0">
          <Image
            src="/gran-futbolista-1.png"
            alt="Gran Futbolista"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/75 via-black/60 to-white/10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.08),rgba(0,0,0,0.65))]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 py-14 md:py-18 text-white">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.30em] text-white/80">
              {t?.kicker}
            </p>

            <h1 className="mt-4 text-4xl md:text-6xl font-semibold leading-tight">
              {t?.hero?.title}
              <span className="block text-white/90">{t?.hero?.subtitle}</span>
            </h1>

            <p className="mt-6 text-sm md:text-base text-white/85 leading-7">
              {richText(t?.hero?.intro, { campBold: "", shopBold: "" })
                .split("{campBold}")
                .join("")}
              {String(t?.hero?.intro || "").includes("{campBold}") ? (
                <>
                  {" "}
                  <span className="font-semibold">
                    {t?.hero?.campBold}
                  </span>{" "}
                </>
              ) : null}
              {String(t?.hero?.intro || "").includes("{shopBold}") ? (
                <>
                  <span className="font-semibold">
                    {t?.hero?.shopBold}
                  </span>{" "}
                </>
              ) : null}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              {/* ✅ CAMP: scroll to form (submit vodi na Monri automatski) */}
              <a
                href="#prijava"
                className={cn(
                  "px-7 py-3.5 rounded-xl",
                  "text-[11px] font-semibold uppercase tracking-[0.18em]",
                  "bg-white text-black border border-white",
                  "hover:bg-transparent hover:text-white transition",
                  "text-center",
                )}
              >
                {t?.hero?.ctaCamp || "Apply & Pay"}
              </a>

              {/* ✅ GF MERCH: vodi na GF SHOP (druga firma) */}
              <Link
                href={`/${lang}/gf-shop`}
                className={cn(
                  "px-7 py-3.5 rounded-xl",
                  "text-[11px] font-semibold uppercase tracking-[0.18em]",
                  "border border-white text-white",
                  "hover:bg-white hover:text-black transition",
                  "text-center",
                )}
              >
                {t?.hero?.ctaShop || "Shop GF Merch"}
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <FactCard label={t?.hero?.facts?.dates} value={CAMP.date} />
              <FactCard
                label={t?.hero?.facts?.location}
                value={CAMP.location}
              />
              <FactCard label={t?.hero?.facts?.age} value={CAMP.age} />
              <FactCard label={t?.hero?.facts?.price} value={CAMP.price} />
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS GRID (GF MERCH) */}
      <section className="max-w-7xl mx-auto px-5 py-12 md:py-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
              {t?.products?.kicker}
            </p>
            <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
              {t?.products?.title}
            </h2>
            <p className="mt-3 text-sm text-neutral-600 leading-6">
              {t?.products?.text}
            </p>
          </div>

          {/* ✅ GF SHOP */}
          <Link
            href={`/${lang}/gf-shop`}
            className="inline-flex items-center justify-center px-6 h-11 rounded-xl border border-black bg-black text-white
                       text-[11px] font-semibold uppercase tracking-[0.18em]
                       hover:bg-white hover:text-black transition"
          >
            {t?.products?.openShop || "Open GF shop"}
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((p) => (
            <ProductPromoCard
              key={p.title || p.img}
              lang={lang}
              p={p}
              labels={{
                learnMore: t?.products?.learnMore || "View",
                allInShop: t?.products?.allInShop || "All products",
              }}
            />
          ))}
        </div>
      </section>

      {/* VIDEO */}
      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-5 py-12 md:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                {t?.video?.kicker}
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
                {t?.video?.title}
              </h2>
              <p className="mt-3 text-sm text-neutral-600 leading-7">
                {t?.video?.text}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(t?.features || []).map((f) => (
                  <MiniFeature key={f.k} item={f} />
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-black shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
              <video
                controls
                preload="metadata"
                className="w-full h-full aspect-video object-cover"
              >
                <source src={VIDEO_URL} type="video/mp4" />
                {t?.video?.fallback || "Your browser does not support video."}
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* CAMP DETAILS */}
      <section className="max-w-7xl mx-auto px-5 py-12 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
              {t?.details?.kicker}
            </p>
            <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
              {t?.details?.title}
            </h2>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <InfoCard title={t?.details?.cards?.dates} text={CAMP.date} />
              <InfoCard
                title={t?.details?.cards?.location}
                text={CAMP.location}
              />
              <InfoCard
                title={t?.details?.cards?.ageGroups}
                text={t?.details?.ageGroupsText}
              />
              <InfoCard
                title={t?.details?.cards?.dailySchedule}
                text={richText(t?.details?.dailyScheduleText, {
                  hours: CAMP.hours,
                })}
              />
            </div>

            <div className="mt-8 rounded-3xl border border-neutral-200 bg-white p-6 shadow-[0_18px_50px_rgba(0,0,0,0.06)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                {t?.details?.includedKicker}
              </p>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-neutral-700">
                {(t?.included || []).map((x) => (
                  <div key={x} className="flex gap-2">
                    <span className="mt-0.5">✓</span>
                    <span className="leading-6">{x}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-neutral-200 pt-5">
                <p className="text-sm text-neutral-600">
                  {t?.details?.priceLabel || "Price"}{" "}
                  <span className="font-semibold text-neutral-900">
                    {CAMP.price}
                  </span>
                </p>

                {/* ✅ ide na formu, a submit radi redirect na Monri */}
                <a
                  href="#prijava"
                  className="px-6 h-11 inline-flex items-center justify-center rounded-xl border border-black bg-black text-white
                             text-[11px] font-semibold uppercase tracking-[0.18em]
                             hover:bg-white hover:text-black transition"
                >
                  {t?.details?.ctaApply || "Apply & Pay"}
                </a>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-[0_18px_50px_rgba(0,0,0,0.06)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                {t?.sidebar?.kicker}
              </p>

              <div className="mt-4 space-y-3 text-sm text-neutral-700">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-neutral-500">{t?.sidebar?.phone}</span>
                  <span className="font-semibold text-neutral-900">
                    +385 91 571 2431 (Dino)
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <span className="text-neutral-500">{t?.sidebar?.email}</span>
                  <span className="font-semibold text-neutral-900">
                    dino.bartoluci@gmail.com
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <span className="text-neutral-500">{t?.sidebar?.web}</span>
                  <span className="font-semibold text-neutral-900">
                    granfutbolistacamps.com
                  </span>
                </div>
              </div>

              <div className="mt-6 border-t border-neutral-200 pt-5">
                <Link
                  href={`/${lang}/gf-shop`}
                  className="w-full h-11 inline-flex items-center justify-center rounded-xl border border-black bg-black text-white
                             text-[11px] font-semibold uppercase tracking-[0.18em]
                             hover:bg-white hover:text-black transition"
                >
                  {t?.sidebar?.ctaShop || "Shop GF Merch"}
                </Link>

                <a
                  href="#prijava"
                  className="mt-3 w-full h-11 inline-flex items-center justify-center rounded-xl border border-neutral-300 bg-white text-black
                             text-[11px] font-semibold uppercase tracking-[0.18em]
                             hover:border-black transition"
                >
                  {t?.sidebar?.ctaSignup || "Apply for camp"}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* SIGNUP FORM */}
      <section
        id="prijava"
        className="border-t border-neutral-200 bg-neutral-50"
      >
        <div className="max-w-7xl mx-auto px-5 py-12 md:py-14">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
              {t?.signup?.kicker}
            </p>
            <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
              {t?.signup?.title}
            </h2>
            <p className="mt-3 text-sm text-neutral-600 leading-7">
              {t?.signup?.text}
            </p>
          </div>

          <div className="mt-8">
            {/* ✅ ovaj form submit radi: supabase insert + redirect na monri */}
            <CampSignupForm lang={lang} />
          </div>

          <p className="mt-6 text-xs text-neutral-500">
            {t?.signup?.notePay ||
              "After submitting the application, you will be redirected to payment automatically."}
          </p>
        </div>
      </section>
    </main>
  );
}

/* ---------- UI bits ---------- */

function FactCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/15 bg-black/25 backdrop-blur-sm p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75">
        {label}
      </p>
      <p className="mt-2 text-sm text-white/90 leading-6">{value}</p>
    </div>
  );
}

function ProductPromoCard({ lang, p, labels }) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.06)] hover:shadow-[0_22px_60px_rgba(0,0,0,0.10)] transition">
      <div className="relative aspect-4/3 bg-neutral-100">
        <Image
          src={p.img}
          alt={p.title || ""}
          fill
          className="object-cover group-hover:scale-[1.02] transition"
          sizes="(max-width: 1024px) 100vw, 33vw"
        />
        {p.badge ? (
          <div className="absolute top-4 left-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-black text-white">
              {p.badge}
            </span>
          </div>
        ) : null}
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900">{p.title}</h3>
        <p className="mt-2 text-sm text-neutral-600 leading-6">{p.desc}</p>

        <div className="mt-5 flex gap-3">
          <Link
            href={p.href(lang)}
            className="inline-flex items-center justify-center px-5 h-11 rounded-xl border border-black bg-black text-white
                       text-[11px] font-semibold uppercase tracking-[0.18em]
                       hover:bg-white hover:text-black transition"
          >
            {labels.learnMore}
          </Link>

          <Link
            href={`/${lang}/gf-shop`}
            className="inline-flex items-center justify-center px-5 h-11 rounded-xl border border-neutral-300 bg-white text-black
                       text-[11px] font-semibold uppercase tracking-[0.18em]
                       hover:border-black transition"
          >
            {labels.allInShop}
          </Link>
        </div>
      </div>
    </div>
  );
}

function MiniFeature({ item }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
        {item.k}
      </p>
      <p className="mt-2 text-sm font-semibold text-neutral-900">{item.t}</p>
      <p className="mt-2 text-sm text-neutral-600 leading-6">{item.d}</p>
    </div>
  );
}

function InfoCard({ title, text }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_10px_25px_rgba(0,0,0,0.05)]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
        {title}
      </p>
      <p className="mt-2 text-sm text-neutral-800 leading-6">{text}</p>
    </div>
  );
}
