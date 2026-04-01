const SORT_LABELS = {
  hr: {
    newest: "Najnovije",
    "price-asc": "Cijena: niža prema višoj",
    "price-desc": "Cijena: viša prema nižoj",
  },
  en: {
    newest: "Newest",
    "price-asc": "Price: Low to High",
    "price-desc": "Price: High to Low",
  },
};

const TEXT = {
  hr: {
    showing: "Prikazano",
    of: "od",
    products: "proizvoda",
    sort: "Poredaj",
  },
  en: {
    showing: "Showing",
    of: "of",
    products: "products",
    sort: "Sort",
  },
};

export default function ResultsBar({
  count = 0,
  total = 0,
  sort = "newest",
  lang = "hr",
}) {
  const locale = lang === "en" ? "en" : "hr";
  const t = TEXT[locale];
  const labels = SORT_LABELS[locale] || SORT_LABELS.hr;

  return (
    <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
      <p className="text-sm text-neutral-600">
        {t.showing}{" "}
        <span className="font-semibold text-neutral-900">{count}</span> {t.of}{" "}
        <span className="font-semibold text-neutral-900">{total}</span>{" "}
        {t.products}
      </p>

      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
        {t.sort}:{" "}
        <span className="text-neutral-900">
          {labels[sort] || labels.newest}
        </span>
      </p>
    </div>
  );
}
