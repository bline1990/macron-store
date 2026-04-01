import Link from "next/link";

function Panel({ href, eyebrow, title, desc, bullets = [], cta }) {
  return (
    <Link
      href={href}
      className={[
        "group relative overflow-hidden rounded-2xl",
        "border border-white/10 bg-white/6",
        "hover:bg-white/10 hover:border-white/20",
        "transition shadow-[0_18px_50px_rgba(0,0,0,0.25)]",
      ].join(" ")}
    >
      {/* subtle sheen */}
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition">
        <div className="absolute -inset-24 bg-linear-to-tr from-white/0 via-white/12 to-white/0 rotate-12" />
      </div>

      {/* soft top highlight */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.10),transparent_55%)]" />

      <div className="relative p-6 md:p-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70">
          {eyebrow}
        </p>

        <h3 className="mt-3 text-xl md:text-2xl font-semibold text-white">
          {title}
        </h3>

        <p className="mt-3 text-sm md:text-[15px] text-white/80 leading-7">
          {desc}
        </p>

        {bullets.length > 0 && (
          <ul className="mt-5 space-y-2 text-sm text-white/85">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-white/80" />
                <span className="leading-6">{b}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
          {cta}{" "}
          <span className="group-hover:translate-x-0.5 transition">→</span>
        </div>
      </div>
    </Link>
  );
}

export default function HomeMenuGuide({ lang, dict }) {
  const t = dict?.homeMenuGuide || {};

  const items = [
    {
      href: `/${lang}/club-shop`,
      eyebrow: t.items?.clubShop?.eyebrow || "Club Shop",
      title: t.items?.clubShop?.title || "Official club collections",
      desc:
        t.items?.clubShop?.desc ||
        "Personalized kits and fan gear — tailored per club that Macron supports.",
      bullets: t.items?.clubShop?.bullets || [
        "Club-specific products",
        "Kits & fanwear",
        "Quick access to club pages",
      ],
    },
    {
      href: `/${lang}/teamwear`,
      eyebrow: t.items?.teamwear?.eyebrow || "Sports Teamwear",
      title: t.items?.teamwear?.title || "Sports teamwear by sport",
      desc:
        t.items?.teamwear?.desc ||
        "Performance kits and match-day sets organized by sport for fast selection.",
      bullets: t.items?.teamwear?.bullets || [
        "Football, basket, volley…",
        "Match kits & training sets",
        "Built for athletes",
      ],
    },
    {
      href: `/${lang}/essentials`,
      eyebrow: t.items?.essentials?.eyebrow || "Sports Essentials",
      title: t.items?.essentials?.title || "Sports essentials & accessories",
      desc:
        t.items?.essentials?.desc ||
        "Everything around the kit — base layers, socks, bags and training add-ons.",
      bullets: t.items?.essentials?.bullets || [
        "Accessories & add-ons",
        "Training gear",
        "Everyday essentials",
      ],
    },
    {
      href: `/${lang}/gran-futbolista`,
      eyebrow: t.items?.junior?.eyebrow || "Gran futbolista",
      title: t.items?.junior?.title || "Junior teamwear + essentials",
      desc:
        t.items?.junior?.desc ||
        "Junior collections organised by sport, plus accessories and training must-haves.",
      bullets: t.items?.junior?.bullets || [
        "JNR Teamwear by sport",
        "JNR Essentials & accessories",
        "Kid sizing (via Woo later)",
      ],
    },
  ];

  const highlights = t.highlights || [
    { t: "Comfort", d: "Better focus in training" },
    { t: "Confidence", d: "Look & feel like a team" },
    { t: "Consistency", d: "Show up every session" },
  ];

  return (
    <section className="relative border-b border-neutral-200 text-white overflow-hidden">
      {/* Premium charcoal background */}
      <div className="absolute inset-0 bg-linear-to-b from-neutral-900 via-neutral-950 to-black" />

      {/* Soft “break the darkness” layers */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.10),transparent_55%)]" />
        <div className="absolute -top-40 -left-40 w-160 h-160 rounded-full bg-white/8 blur-3xl" />
        <div className="absolute top-10 -right-60 w-180 h-180 rounded-full bg-white/6 blur-3xl" />
      </div>

      {/* watermark layer */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-linear-to-b from-white/0 via-white/0 to-black/40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 py-14 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.30em] text-white/70">
              {t.kicker || "A premium way to shop"}
            </p>

            <h2 className="mt-3 text-2xl md:text-3xl font-semibold text-white">
              {t.title ||
                "Invest in the right gear — and you invest in progress"}
            </h2>

            <p className="mt-4 text-sm md:text-[15px] text-white/80 leading-7">
              {t.desc ||
                "Great equipment isn’t “just clothing”. It’s confidence, comfort and consistency — the things that keep athletes showing up. For kids, it means feeling part of the team. For adults, it means training without compromise. Choose your path below and shop in seconds."}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
              {highlights.map((x) => (
                <div
                  key={x.t}
                  className="rounded-2xl border border-white/12 bg-white/6 px-5 py-4"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75">
                    {x.t}
                  </p>
                  <p className="mt-1 text-sm text-white/80">{x.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((it) => (
            <Panel key={it.href} {...it} cta={t.cta || "Explore"} />
          ))}
        </div>
      </div>
    </section>
  );
}
