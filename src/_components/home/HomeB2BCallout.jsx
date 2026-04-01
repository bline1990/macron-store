import Link from "next/link";

export default function HomeB2BCallout({ lang, dict }) {
  return (
    <section className="border-t border-neutral-200 bg-neutral-950 text-white">
      <div className="max-w-7xl mx-auto px-5 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/60">
              {dict?.homeB2B?.eyebrow || "Clubs & Organizations"}
            </p>

            <h2 className="mt-3 text-3xl md:text-4xl font-semibold leading-tight">
              {dict?.homeB2B?.title ||
                "B2B pricing, team orders & tailored offers"}
            </h2>

            <p className="mt-4 text-sm md:text-base text-white/75 leading-7 max-w-2xl">
              {dict?.homeB2B?.desc ||
                "Fast quoting, club discounts, and support for bulk orders."}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href={`/${lang}/contact`}
                className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em]
                bg-white text-black border border-white rounded
                hover:bg-transparent hover:text-white transition text-center"
              >
                {dict?.homeB2B?.ctaQuote || "Request a quote"}
              </Link>

              <Link
                href={`/${lang}/club-shop`}
                className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em]
                border border-white text-white rounded
                hover:bg-white hover:text-black transition text-center"
              >
                {dict?.homeB2B?.ctaClub || "Explore club shop"}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">
                {dict?.homeB2B?.boxTitle || "What you get"}
              </p>

              <ul className="mt-4 space-y-3 text-sm text-white/80">
                {(dict?.homeB2B?.benefits || []).map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="text-white/60">✓</span>
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-xl bg-black/30 border border-white/10 p-4">
                <p className="text-xs text-white/70 leading-6">
                  {dict?.homeB2B?.note || "Final terms will be confirmed."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
