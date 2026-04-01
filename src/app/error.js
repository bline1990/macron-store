"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    // log u konzolu; kasnije možeš spojit Sentry
    console.error("Global error boundary:", error);
  }, [error]);

  return (
    <main className="min-h-[60vh] flex items-center justify-center px-5 py-16">
      <div className="max-w-lg w-full border border-neutral-200 rounded-2xl bg-white p-8 shadow-sm">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
          Something went wrong
        </p>

        <h1 className="mt-3 text-2xl font-semibold text-neutral-900">
          We hit an unexpected error
        </h1>

        <p className="mt-3 text-sm text-neutral-600 leading-6">
          Try again, or go back to the homepage.
        </p>

        {error?.message ? (
          <pre className="mt-5 text-xs bg-neutral-50 border border-neutral-200 rounded-lg p-3 overflow-auto">
            {String(error.message)}
          </pre>
        ) : null}

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black bg-black text-white rounded-xl hover:bg-white hover:text-black transition text-center"
          >
            Try again
          </button>

          <Link
            href="/"
            className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black rounded-xl hover:bg-black hover:text-white transition text-center"
          >
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
