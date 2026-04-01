"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import CartItemRow from "./CartItemRow";

function formatEUR(v) {
  const n = Number(v) || 0;
  return `€${n.toFixed(2)}`;
}

export default function CartClient({ lang, dict }) {
  const { items, subtotal, count, hydrated, clear } = useCart();

  const c = dict?.cart || {};
  const empty = c?.empty || {};
  const itemsDict = c?.items || {};
  const summary = c?.summary || {};

  if (!hydrated) {
    return (
      <div className="border border-neutral-200 rounded-xl p-8 bg-white">
        <p className="text-sm text-neutral-600">{c.loading}</p>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="border border-neutral-200 rounded-xl p-10 bg-white text-center">
        <p className="text-sm text-neutral-700 font-semibold">{empty.title}</p>
        <p className="mt-2 text-sm text-neutral-500">{empty.subtitle}</p>

        <div className="mt-6">
          <Link
            href={`/${lang}/shop`}
            className="inline-flex items-center justify-center
              text-[11px] font-semibold uppercase tracking-[0.18em]
              border border-black bg-black text-white px-5 py-3 rounded
              hover:bg-white hover:text-black transition"
          >
            {empty.cta}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
      {/* Items */}
      <div className="border border-neutral-200 rounded-xl bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
            {itemsDict.title} ({count})
          </p>

          <button
            type="button"
            onClick={clear}
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500 hover:text-black"
          >
            {itemsDict.clear}
          </button>
        </div>

        <div className="divide-y divide-neutral-200">
          {items.map((it) => (
            <CartItemRow key={it.key} item={it} lang={lang} dict={dict} />
          ))}
        </div>
      </div>

      {/* Summary */}
      <aside className="border border-neutral-200 rounded-xl bg-white p-6 h-fit lg:sticky lg:top-24">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
          {summary.title}
        </p>

        <div className="mt-4 space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-neutral-600">{summary.subtotal}</span>
            <span className="font-semibold text-neutral-900">
              {formatEUR(subtotal)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-neutral-600">{summary.delivery}</span>
            <span className="text-neutral-500">{summary.delivery_note}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-neutral-600">{summary.discount}</span>
            <span className="text-neutral-500">{summary.discount_note}</span>
          </div>
        </div>

        <div className="mt-6 border-t border-neutral-200 pt-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-neutral-900">
            {summary.total}
          </span>
          <span className="text-lg font-bold text-neutral-900">
            {formatEUR(subtotal)}
          </span>
        </div>

        <div className="mt-6 space-y-3">
          <Link
            href={`/${lang}/checkout`}
            className="w-full inline-flex items-center justify-center
              text-[11px] font-semibold uppercase tracking-[0.18em]
              border border-black bg-black text-white py-3 rounded
              hover:bg-white hover:text-black transition"
          >
            {summary.cta_checkout}
          </Link>

          <Link
            href={`/${lang}/shop`}
            className="w-full inline-flex items-center justify-center
              text-[11px] font-semibold uppercase tracking-[0.18em]
              border border-neutral-300 bg-white text-black py-3 rounded
              hover:border-black transition"
          >
            {summary.cta_continue}
          </Link>
        </div>

        <p className="mt-5 text-xs text-neutral-500 leading-5">
          • {summary.note_secure}
          <br />• {summary.note_returns}
        </p>
      </aside>
    </div>
  );
}
