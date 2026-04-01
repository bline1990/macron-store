import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex items-center justify-center px-5 py-16">
      <div className="max-w-lg w-full border border-neutral-200 rounded-2xl bg-white p-8 shadow-sm">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
          404
        </p>

        <h1 className="mt-3 text-2xl font-semibold text-neutral-900">
          Page not found
        </h1>

        <p className="mt-3 text-sm text-neutral-600 leading-6">
          The page you’re looking for doesn’t exist or was moved.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link
            href="/"
            className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black bg-black text-white rounded-xl hover:bg-white hover:text-black transition text-center"
          >
            Back to home
          </Link>

          <Link
            href="/en/shop"
            className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black rounded-xl hover:bg-black hover:text-white transition text-center"
          >
            Browse products
          </Link>
        </div>
      </div>
    </main>
  );
}
