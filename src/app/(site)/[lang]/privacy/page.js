import Link from "next/link";

export default async function Page({ params }) {
  const { lang } = await params;

  return (
    <main className="bg-white">
      <div className="max-w-3xl mx-auto px-5 py-14">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
          Legal
        </p>
        <h1 className="mt-3 text-3xl font-semibold">Privacy Policy</h1>
        <p className="mt-4 text-sm text-neutral-600 leading-7">
          Placeholder privacy policy. Replace with official legal text provided
          by Fundus Sport / Macron partner.
        </p>

        <div className="mt-10 space-y-6 text-sm text-neutral-700 leading-7">
          <section>
            <h2 className="text-lg font-semibold text-neutral-900">
              1. Data we collect
            </h2>
            <p className="mt-2">
              Basic account/order details (name, email, address), and technical
              data (cookies, analytics) – placeholder.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900">
              2. Why we process data
            </h2>
            <p className="mt-2">
              To fulfill orders, provide support, and improve services
              (placeholder).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900">
              3. Your rights
            </h2>
            <p className="mt-2">
              Access, correction, deletion, portability, objection – under GDPR
              (placeholder).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-neutral-900">
              4. Contact
            </h2>
            <p className="mt-2">support@fundus-sport.com (placeholder)</p>
          </section>
        </div>

        <div className="mt-12 flex gap-3">
          <Link
            href={`/${lang}/terms`}
            className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black rounded hover:bg-black hover:text-white transition"
          >
            Terms →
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
