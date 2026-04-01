import Link from "next/link";

const TEXT = {
  hr: {
    page: "Stranica",
    of: "od",
    previous: "Prethodna",
    next: "Sljedeća",
  },
  en: {
    page: "Page",
    of: "of",
    previous: "Previous",
    next: "Next",
  },
};

function buildHref(basePath, searchParams, nextPage) {
  const sp =
    searchParams instanceof URLSearchParams
      ? new URLSearchParams(searchParams.toString())
      : new URLSearchParams(searchParams);

  sp.set("page", String(nextPage));
  return `${basePath}?${sp.toString()}`;
}

export default function Pagination({
  basePath,
  searchParams,
  page,
  perPage,
  total,
  lang = "hr",
}) {
  const t = TEXT[lang] || TEXT.hr;

  const totalPages = Math.max(1, Math.ceil(total / perPage));
  if (totalPages <= 1) return null;

  const prevDisabled = page <= 1;
  const nextDisabled = page >= totalPages;

  return (
    <div className="mt-10 flex items-center justify-between border-t border-neutral-200 pt-6">
      <div className="text-xs text-neutral-500">
        {t.page} <span className="font-semibold text-neutral-800">{page}</span>{" "}
        {t.of}{" "}
        <span className="font-semibold text-neutral-800">{totalPages}</span>
      </div>

      <div className="flex items-center gap-3">
        {prevDisabled ? (
          <span className="px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] border border-neutral-300 rounded text-neutral-400 cursor-not-allowed">
            {t.previous}
          </span>
        ) : (
          <Link
            href={buildHref(basePath, searchParams, page - 1)}
            className="px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black rounded hover:bg-black hover:text-white transition"
          >
            {t.previous}
          </Link>
        )}

        {nextDisabled ? (
          <span className="px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] border border-neutral-300 rounded text-neutral-400 cursor-not-allowed">
            {t.next}
          </span>
        ) : (
          <Link
            href={buildHref(basePath, searchParams, page + 1)}
            className="px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black rounded hover:bg-black hover:text-white transition"
          >
            {t.next}
          </Link>
        )}
      </div>
    </div>
  );
}
