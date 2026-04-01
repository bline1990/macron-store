import Link from "next/link";
import Image from "next/image";

export default function HomeHero({ lang, dict }) {
  const t = dict?.home?.hero || {};

  return (
    <section className="relative border-b border-neutral-200 overflow-hidden">
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <Image
          src="/macron-store.png"
          alt={t.imgAlt || "Macron Official Store"}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" />
      </div>

      {/* CONTENT */}
      <div className="relative max-w-7xl mx-auto px-5 py-20 md:py-28 text-white">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70">
          {t.eyebrow || "Official Macron Store"}
        </p>

        <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight max-w-3xl">
          {t.title || "Gear up for the new season"}
        </h1>

        <p className="mt-6 max-w-2xl text-sm md:text-base text-white/85 leading-7">
          {t.desc ||
            "Discover the latest Macron collections, match kits and training essentials. Exclusive B2B pricing available for clubs and organisations."}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            href={`/${lang}/shop`}
            className="px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em]
            bg-white text-black border border-white rounded
            hover:bg-transparent hover:text-white transition text-center"
          >
            {t.ctaNew || "Shop new arrivals"}
          </Link>
        </div>
      </div>
    </section>
  );
}
