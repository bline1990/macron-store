import ProductGrid from "@/_components/products/ProductGrid";
import Pagination from "@/_components/products/Pagination";
import SortDropdown from "@/_components/products/SortDropdown";
import FilterSidebar from "@/_components/products/FilterSidebar";
import MobileFiltersButton from "@/_components/products/MobileFiltersButton";
import { getProducts } from "@/_lib/products/getProducts";
import ActiveFiltersBar from "@/_components/products/ActiveFiltersBar";
import ResultsBar from "@/_components/products/ResultsBar";
import EmptyState from "@/_components/products/EmptyState";

const TEXT = {
  hr: {
    title: "Shop",
    productsLabel: "proizvoda",
  },
  en: {
    title: "Shop",
    productsLabel: "products",
  },
};

export default async function Page({ params, searchParams }) {
  const { lang } = await params;
  const t = TEXT[lang] || TEXT.hr;

  const sp = await searchParams;

  const sort = String(sp?.sort || "newest");
  const page = Number(sp?.page || 1);
  const perPage = 12;

  // Filteri iz URL-a
  const sport = String(sp?.sport || "")
    .trim()
    .toLowerCase();
  const gender = String(sp?.gender || "")
    .trim()
    .toLowerCase();
  const size = String(sp?.size || "")
    .trim()
    .toLowerCase();
  const club = String(sp?.club || "")
    .trim()
    .toLowerCase();
  const essentials = String(sp?.essentials || "")
    .trim()
    .toLowerCase();

  // Gran Futbolista filter
  const gf = String(sp?.gf || "")
    .trim()
    .toLowerCase();

  const sale =
    String(sp?.sale || "")
      .trim()
      .toLowerCase() === "true";

  const { items, total } = await getProducts({
    page,
    perPage,
    sort,
    filters: {
      sale,
      sport,
      gender,
      size,
      club,
      essentials,
      gf,
    },
  });

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">{t.title}</h1>
          <p className="text-sm text-neutral-500 mt-1">
            {total} {t.productsLabel}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <MobileFiltersButton lang={lang} />
          <SortDropdown lang={lang} />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8">
        <div className="hidden md:block">
          <FilterSidebar lang={lang} />
        </div>

        <div>
          <ActiveFiltersBar lang={lang} />
          <ResultsBar
            count={items.length}
            total={total}
            sort={sort}
            lang={lang}
          />

          {items.length === 0 ? (
            <EmptyState lang={lang} />
          ) : (
            <>
              <ProductGrid lang={lang} products={items} />

              <Pagination
                basePath={`/${lang}/shop`}
                searchParams={sp}
                page={page}
                perPage={perPage}
                total={total}
                lang={lang}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
