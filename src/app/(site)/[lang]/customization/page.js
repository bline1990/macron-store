// src/app/(site)/[lang]/customization/page.js
import CustomisationQuoteForm from "@/_components/customization/CustomizationQuoteForm";
import Image from "next/image";
import Link from "next/link";
import { getDict } from "@/_lib/i18n/config";

function cn(...c) {
  return c.filter(Boolean).join(" ");
}

function SectionTitle({ kicker, title, text }) {
  return (
    <div className="max-w-3xl">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
        {kicker}
      </p>
      <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-neutral-900">
        {title}
      </h2>
      {text ? (
        <p className="mt-3 text-sm text-neutral-600 leading-7">{text}</p>
      ) : null}
    </div>
  );
}

function ProCon({ title, items, tone = "pro" }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
        {title}
      </p>
      <div className="mt-3 space-y-2 text-sm text-neutral-700">
        {(items || []).map((x) => (
          <div key={x} className="flex gap-2">
            <span className={cn("mt-0.5", tone === "pro" ? "" : "opacity-80")}>
              {tone === "pro" ? "✓" : "–"}
            </span>
            <span className="leading-6">{x}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MethodCard({ title, subtitle, img, children, anchor }) {
  return (
    <section
      id={anchor}
      className="scroll-mt-24 rounded-3xl border border-neutral-200 bg-white overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.06)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative min-h-60 lg:min-h-full bg-neutral-700">
          <Image
            src={img}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/50 to-transparent" />
          <div className="absolute left-6 bottom-6">
            <p className="text-white text-[11px] font-semibold uppercase tracking-[0.22em]">
              {subtitle}
            </p>
            <h3 className="mt-2 text-white text-2xl md:text-3xl font-semibold">
              {title}
            </h3>
          </div>
        </div>

        <div className="p-6 md:p-8">{children}</div>
      </div>
    </section>
  );
}

function Gallery({ items = [], title }) {
  return (
    <div className="mt-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
        {title}
      </p>

      <div className="mt-3 grid grid-cols-3 gap-3">
        {items.map((it) => (
          <div
            key={it.src}
            className="relative aspect-4/3 rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100"
          >
            <Image
              src={it.src}
              alt={it.alt || ""}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 33vw, 220px"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function Page({ params }) {
  const { lang } = await params;
  const dict = await getDict(lang);
  const t = dict.customization;

  return (
    <main className="bg-white text-neutral-900">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-neutral-200">
        <div className="absolute inset-0">
          <Image
            src="/custom-8.jpg"
            alt={t.hero.imageAlt}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/85 via-black/55 to-white/20" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 py-14 md:py-18 text-white">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.30em] text-white/80">
              {t.hero.kicker}
            </p>
            <h1 className="mt-4 text-4xl md:text-6xl font-semibold leading-tight">
              {t.hero.title}
              <span className="block text-white/90">{t.hero.subtitle}</span>
            </h1>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href={`/${lang}/shop`}
                className={cn(
                  "px-7 py-3.5 rounded-xl",
                  "text-[11px] font-semibold uppercase tracking-[0.18em]",
                  "bg-black text-white border border-white",
                  "hover:bg-black/40 hover:text-white transition",
                  "text-center",
                )}
              >
                {t.hero.ctaShop}
              </Link>

              <Link
                href="#quote"
                className={cn(
                  "px-7 py-3.5 rounded-xl",
                  "text-[11px] font-semibold uppercase tracking-[0.18em]",
                  "bg-black text-white border border-white",
                  "hover:bg-black/40 hover:text-white transition",
                  "text-center",
                )}
              >
                {t.hero.ctaQuote}
              </Link>
            </div>

            {/* Jump */}
            <div className="mt-10 flex flex-wrap gap-2">
              <a
                href="#embroidery"
                className="px-4 h-10 inline-flex items-center rounded-full border border-white/20 bg-black text-white/90
                           text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-black/40 transition"
              >
                {t.sections.embroidery}
              </a>
              <a
                href="#vinyl"
                className="px-4 h-10 inline-flex items-center rounded-full border border-white/20 bg-black text-white/90
                           text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-black/40 transition"
              >
                {t.sections.vinyl}
              </a>
              <a
                href="#dtf"
                className="px-4 h-10 inline-flex items-center rounded-full border border-white/20 bg-black text-white/90
                           text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-black/40 transition"
              >
                {t.sections.dtf}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="max-w-7xl mx-auto px-5 py-12 md:py-14">
        <SectionTitle
          kicker={t.intro.kicker}
          title={t.intro.title}
          text={t.intro.text}
        />

        {/* compare table */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.06)]">
          <div className="grid grid-cols-4 text-[11px] font-semibold uppercase tracking-[0.18em]">
            <div className="p-4 bg-neutral-50 border-b border-neutral-200 text-neutral-500">
              {t.compare.criteriaLabel}
            </div>
            <div className="p-4 bg-neutral-50 border-b border-neutral-200">
              {t.sections.embroidery}
            </div>
            <div className="p-4 bg-neutral-50 border-b border-neutral-200">
              {t.sections.vinyl}
            </div>
            <div className="p-4 bg-neutral-50 border-b border-neutral-200">
              {t.sections.dtf}
            </div>
          </div>

          <div className="divide-y divide-neutral-200">
            {t.compare.rows.map((row) => (
              <div key={row.k} className="grid grid-cols-4 text-sm">
                <div className="p-4 text-neutral-600 bg-neutral-50/40">
                  {row.k}
                </div>
                <div className="p-4">{row.a}</div>
                <div className="p-4">{row.b}</div>
                <div className="p-4">{row.c}</div>
              </div>
            ))}
          </div>
        </div>

        {/* placements + files */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-[0_18px_50px_rgba(0,0,0,0.06)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
              {t.sections.placements}
            </p>
            <div className="mt-4 space-y-2 text-sm text-neutral-700">
              {t.placements.map((x) => (
                <div key={x} className="flex gap-2">
                  <span className="mt-0.5">✓</span>
                  <span className="leading-6">{x}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-[0_18px_50px_rgba(0,0,0,0.06)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
              {t.sections.files}
            </p>

            <p className="mt-3 text-sm text-neutral-600 leading-7">
              {t.files.text}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                  {t.files.vectorTitle}
                </p>
                <p className="mt-2 text-neutral-800">{t.files.vectorValue}</p>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                  {t.files.imageTitle}
                </p>
                <p className="mt-2 text-neutral-800">{t.files.imageValue}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METHODS */}
      <section className="max-w-7xl mx-auto px-5 pb-12 md:pb-14 space-y-8">
        <MethodCard
          anchor="embroidery"
          title={t.sections.embroidery}
          subtitle={t.methodSubtitles.embroidery}
          img="/embroidery.jpg"
        >
          <p className="text-sm text-neutral-700 leading-7">
            {t.methods.embroidery.p1}
          </p>
          <p className="mt-4 text-sm text-neutral-700 leading-7">
            {t.methods.embroidery.p2}
          </p>

          <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
              {t.methods.pricingTitle}
            </p>
            <p className="mt-2 text-sm text-neutral-700 leading-6">
              {t.methods.embroidery.price}
            </p>
            <p className="mt-3 text-sm text-neutral-600 leading-6">
              {t.methods.embroidery.files}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ProCon
              title={t.methods.prosTitle}
              items={t.methods.embroidery.pros}
            />
            <ProCon
              title={t.methods.consTitle}
              items={t.methods.embroidery.cons}
              tone="con"
            />
          </div>

          <Gallery
            title={t.galleryTitle}
            items={[
              { src: "/embroidery.jpg", alt: "Embroidery sample 1" },
              { src: "/embroidery3.jpg", alt: "Embroidery sample 2" },
              { src: "/embroidery2.jpg", alt: "Embroidery sample 3" },
            ]}
          />
        </MethodCard>

        <MethodCard
          anchor="vinyl"
          title={t.sections.vinyl}
          subtitle={t.methodSubtitles.vinyl}
          img="/vinyl1.jpg"
        >
          <p className="text-sm text-neutral-700 leading-7">
            {t.methods.vinyl.p1}
          </p>
          <p className="mt-4 text-sm text-neutral-700 leading-7">
            {t.methods.vinyl.p2}
          </p>

          <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
              {t.methods.pricingTitle}
            </p>
            <p className="mt-2 text-sm text-neutral-700 leading-6">
              {t.methods.vinyl.price}
            </p>
            <p className="mt-3 text-sm text-neutral-600 leading-6">
              {t.methods.vinyl.files}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ProCon title={t.methods.prosTitle} items={t.methods.vinyl.pros} />
            <ProCon
              title={t.methods.consTitle}
              items={t.methods.vinyl.cons}
              tone="con"
            />
          </div>

          <Gallery
            title={t.galleryTitle}
            items={[
              { src: "/vinyl1.jpg", alt: "Vinyl sample 1" },
              { src: "/vinyl2.jpg", alt: "Vinyl sample 2" },
              { src: "/vinyl3.jpg", alt: "Vinyl sample 3" },
            ]}
          />
        </MethodCard>

        <MethodCard
          anchor="dtf"
          title={t.sections.dtf}
          subtitle={t.methodSubtitles.dtf}
          img="/dtf1.jpg"
        >
          <p className="text-sm text-neutral-700 leading-7">
            {t.methods.dtf.p1}
          </p>
          <p className="mt-4 text-sm text-neutral-700 leading-7">
            {t.methods.dtf.p2}
          </p>

          <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
              {t.methods.pricingTitle}
            </p>
            <p className="mt-2 text-sm text-neutral-700 leading-6">
              {t.methods.dtf.price}
            </p>
            <p className="mt-3 text-sm text-neutral-600 leading-6">
              {t.methods.dtf.files}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ProCon title={t.methods.prosTitle} items={t.methods.dtf.pros} />
            <ProCon
              title={t.methods.consTitle}
              items={t.methods.dtf.cons}
              tone="con"
            />
          </div>

          <Gallery
            title={t.galleryTitle}
            items={[
              { src: "/dtf1.jpg", alt: "DTF sample 1" },
              { src: "/dtf2.jpg", alt: "DTF sample 2" },
              { src: "/dtf3.jpg", alt: "DTF sample 3" },
            ]}
          />
        </MethodCard>
      </section>

      {/* FAQ + CTA */}
      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-5 py-12 md:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div>
              <SectionTitle
                kicker={t.sections.faq}
                title={t.faqBlock.title}
                text={t.faqBlock.text}
              />

              <div className="mt-6 space-y-4">
                {t.faq.map((x) => (
                  <div
                    key={x.q}
                    className="rounded-2xl border border-neutral-200 bg-white p-6"
                  >
                    <p className="text-sm font-semibold text-neutral-900">
                      {x.q}
                    </p>
                    <p className="mt-2 text-sm text-neutral-600 leading-7">
                      {x.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              id="quote"
              className="rounded-3xl border border-neutral-200 bg-white p-7 shadow-[0_18px_50px_rgba(0,0,0,0.06)]"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                {t.quoteBlock.kicker}
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-neutral-900">
                {t.quoteBlock.title}
              </h3>
              <p className="mt-3 text-sm text-neutral-600 leading-7">
                {t.quoteBlock.text}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <div className="mt-6">
                  <CustomisationQuoteForm lang={lang} />
                </div>

                <Link
                  href={`/${lang}/shop`}
                  className="px-6 h-11 inline-flex items-center justify-center rounded-xl border border-neutral-300 bg-white text-black
                             text-[11px] font-semibold uppercase tracking-[0.18em]
                             hover:border-black transition"
                >
                  {t.hero.ctaShop}
                </Link>
              </div>

              <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                  {t.whatToSend.title}
                </p>
                <ul className="mt-3 text-sm text-neutral-700 space-y-2">
                  {t.whatToSend.items.map((li) => (
                    <li key={li}>• {li}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
