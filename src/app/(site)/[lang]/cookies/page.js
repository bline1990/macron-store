export default async function Page() {
  return (
    <main className="bg-white">
      <div className="max-w-3xl mx-auto px-5 py-14">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
          Legal
        </p>
        <h1 className="mt-3 text-3xl font-semibold">Cookie Policy</h1>
        <p className="mt-4 text-sm text-neutral-600 leading-7">
          Placeholder cookie policy. Replace with your real cookie categories
          and consent details.
        </p>

        <div className="mt-10 space-y-6 text-sm text-neutral-700 leading-7">
          <section>
            <h2 className="text-lg font-semibold text-neutral-900">
              Necessary cookies
            </h2>
            <p className="mt-2">Used for core site functions (placeholder).</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900">
              Analytics cookies
            </h2>
            <p className="mt-2">
              Used to improve performance and UX (placeholder).
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
