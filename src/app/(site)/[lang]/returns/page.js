import Link from "next/link";

export default async function Page({ params }) {
  const { lang } = await params;

  return (
    <main className="bg-white">
      <div className="max-w-3xl mx-auto px-5 py-14">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
          Help
        </p>
        <h1 className="mt-3 text-3xl font-semibold">Returns</h1>
        <p className="mt-4 text-sm text-neutral-600 leading-7">
          Placeholder returns policy. Replace with official return terms.
        </p>

        <div className="mt-10 space-y-6 text-sm text-neutral-700 leading-7">
          <section>
            <h2 className="text-lg font-semibold text-neutral-900">
              Return period
            </h2>
            <p className="mt-2">14 days from delivery (placeholder).</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900">
              Condition
            </h2>
            <p className="mt-2">
              Unused items in original packaging (placeholder).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900">Refunds</h2>
            <p className="mt-2">
              Refund processed after inspection (placeholder).
            </p>
          </section>
        </div>

        <div className="mt-12 flex gap-3">
          <Link
            href={`/${lang}/shipping`}
            className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black rounded hover:bg-black hover:text-white transition"
          >
            Shipping →
          </Link>
          <Link
            href={`/${lang}`}
            className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-neutral-300 rounded hover:border-black transition"
          >
            Back home
          </Link>
        </div>
      </div>
    </main>
  );
}
