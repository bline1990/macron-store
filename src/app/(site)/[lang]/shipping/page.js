import Link from "next/link";

export default async function Page({ params }) {
  const { lang } = await params;

  return (
    <main className="bg-white">
      <div className="max-w-3xl mx-auto px-5 py-14">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
          Help
        </p>
        <h1 className="mt-3 text-3xl font-semibold">Shipping</h1>
        <p className="mt-4 text-sm text-neutral-600 leading-7">
          Placeholder shipping policy. Replace with real shipping zones and
          prices.
        </p>

        <div className="mt-10 space-y-6 text-sm text-neutral-700 leading-7">
          <section>
            <h2 className="text-lg font-semibold text-neutral-900">
              Delivery time
            </h2>
            <p className="mt-2">2–5 working days (placeholder).</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900">
              Shipping costs
            </h2>
            <p className="mt-2">Calculated at checkout (placeholder).</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900">Tracking</h2>
            <p className="mt-2">
              Tracking details sent by email (placeholder).
            </p>
          </section>
        </div>

        <div className="mt-12 flex gap-3">
          <Link
            href={`/${lang}/returns`}
            className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black rounded hover:bg-black hover:text-white transition"
          >
            Returns →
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
