import Link from "next/link";

export default function EmptyState({
  title = "Nothing here yet",
  description = "Try adjusting filters or return to products.",
  actionHref,
  actionLabel = "Back to products",
}) {
  return (
    <div className="border border-neutral-200 rounded-2xl bg-white p-10 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
        Empty
      </p>
      <h3 className="mt-2 text-xl font-semibold text-neutral-900">{title}</h3>
      <p className="mt-3 text-sm text-neutral-600 leading-6">{description}</p>

      {actionHref ? (
        <div className="mt-6">
          <Link
            href={actionHref}
            className="inline-flex items-center justify-center px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black bg-black text-white rounded-xl hover:bg-white hover:text-black transition"
          >
            {actionLabel}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
