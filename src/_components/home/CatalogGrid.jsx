import Image from "next/image";
import Link from "next/link";

export default function CatalogGrid({ lang, dict, items = [] }) {
  const t = dict?.catalogGrid || {};

  const title = t.title || "Catalogs 2026";
  const countLabel =
    typeof t.countLabel === "function"
      ? t.countLabel(items.length)
      : t.countLabel || "{count} catalogs";

  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-5 py-12">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-2xl font-semibold">{title}</h2>

        <p className="text-sm text-neutral-500">
          {countLabel.replace("{count}", String(items.length))}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((c) => (
          <Link
            key={c.title}
            href={c.href}
            target="_blank"
            rel="noreferrer"
            className="group border border-neutral-200 rounded-xl overflow-hidden bg-white hover:border-black transition"
          >
            <div className="relative aspect-4/5 bg-neutral-100">
              <Image
                src={c.image}
                alt={c.title}
                fill
                className="object-cover group-hover:scale-[1.02] transition"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
              />
            </div>

            <div className="p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                {c.tag || t.tagFallback || "Catalog"}
              </p>

              <p className="mt-2 text-base font-semibold">{c.title}</p>

              {c.subtitle && (
                <p className="mt-1 text-sm text-neutral-600">{c.subtitle}</p>
              )}

              <div className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-2">
                {t.open || "Open"} →
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
