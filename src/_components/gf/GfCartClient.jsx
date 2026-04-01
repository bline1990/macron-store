"use client";

// src/_components/gf/GfCartClient.jsx
import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { useGfCart } from "@/_components/cart/GfCartProvider";

function toNumber(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function unitPriceEUR(it) {
  if (it?.price_cents != null) return toNumber(it.price_cents) / 100;
  const p = toNumber(it?.price, 0);
  if (p >= 1000) return p / 100;
  return p;
}

function moneyEUR(v) {
  const n = toNumber(v, 0);
  return `€${n.toFixed(2)}`;
}

function clampQty(q) {
  const n = Math.floor(toNumber(q, 1));
  return Math.max(1, Math.min(99, n));
}

export default function GfCartClient({ lang }) {
  const { items, hydrated, count, subtotal, updateQty, removeItem, clear } =
    useGfCart();

  const [busyKey, setBusyKey] = useState("");

  const total = useMemo(() => subtotal || 0, [subtotal]);

  if (!hydrated) {
    return (
      <div className="border border-neutral-200 rounded-2xl bg-white p-6">
        <p className="text-sm text-neutral-600">Loading cart…</p>
      </div>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className="border border-neutral-200 rounded-2xl bg-white p-8">
        <p className="text-sm text-neutral-700 font-semibold">
          Your GF cart is empty.
        </p>
        <p className="mt-2 text-sm text-neutral-600">
          Browse GF products and add something.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link
            href={`/${lang}/gran-futbolista`}
            className="px-6 h-11 inline-flex items-center justify-center rounded-xl border border-black bg-black text-white
                       text-[11px] font-semibold uppercase tracking-[0.18em]
                       hover:bg-white hover:text-black transition"
          >
            Back to Gran-Futbolista
          </Link>

          <Link
            href={`/${lang}/gf-shop`}
            className="px-6 h-11 inline-flex items-center justify-center rounded-xl border border-neutral-300 bg-white text-black
                       text-[11px] font-semibold uppercase tracking-[0.18em]
                       hover:border-black transition"
          >
            Browse GF products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* LEFT: items */}
      <div className="lg:col-span-2 border border-neutral-200 rounded-2xl bg-white p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
          Items ({count})
        </p>

        <div className="mt-5 space-y-4">
          {items.map((it) => {
            const price = unitPriceEUR(it);
            const qty = clampQty(it.qty || 1);
            const line = price * qty;
            const img =
              typeof it.image === "string"
                ? it.image
                : it?.image?.src || "/placeholder-product1.jpg";

            return (
              <div
                key={it.key}
                className="flex items-start gap-4 border-b border-neutral-200 pb-4"
              >
                <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-50 shrink-0">
                  <Image
                    src={img}
                    alt={it.name || "Product"}
                    fill
                    className="object-contain p-2"
                    sizes="80px"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold truncate">{it.name}</p>

                  <p className="mt-1 text-xs text-neutral-500">
                    {it.size ? `Size: ${it.size} • ` : ""}
                    {moneyEUR(price)} each
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    {/* Qty */}
                    <div className="flex items-center border border-neutral-300 rounded-xl overflow-hidden">
                      <button
                        type="button"
                        className="w-10 h-10 grid place-items-center hover:bg-neutral-50"
                        onClick={() => {
                          setBusyKey(it.key);
                          updateQty(it.key, clampQty(qty - 1));
                          setTimeout(() => setBusyKey(""), 150);
                        }}
                        aria-label="Decrease quantity"
                        disabled={busyKey === it.key}
                      >
                        −
                      </button>

                      <input
                        value={qty}
                        onChange={(e) =>
                          updateQty(it.key, clampQty(e.target.value))
                        }
                        className="w-12 h-10 text-center text-sm outline-none"
                        inputMode="numeric"
                      />

                      <button
                        type="button"
                        className="w-10 h-10 grid place-items-center hover:bg-neutral-50"
                        onClick={() => {
                          setBusyKey(it.key);
                          updateQty(it.key, clampQty(qty + 1));
                          setTimeout(() => setBusyKey(""), 150);
                        }}
                        aria-label="Increase quantity"
                        disabled={busyKey === it.key}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(it.key)}
                      className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500 hover:text-black"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="shrink-0">
                  <p className="text-sm font-semibold text-right">
                    {moneyEUR(line)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={clear}
            className="px-5 h-11 rounded-xl border border-neutral-300 bg-white text-black
                       text-[11px] font-semibold uppercase tracking-[0.18em]
                       hover:border-black transition"
          >
            Clear cart
          </button>

          <Link
            href={`/${lang}/gf-shop`}
            className="px-5 h-11 inline-flex items-center justify-center rounded-xl border border-neutral-300 bg-white text-black
                       text-[11px] font-semibold uppercase tracking-[0.18em]
                       hover:border-black transition"
          >
            Continue shopping
          </Link>
        </div>
      </div>

      {/* RIGHT: summary */}
      <div className="border border-neutral-200 rounded-2xl bg-white p-6 h-fit">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
          Summary
        </p>

        <div className="mt-5 space-y-3 text-sm">
          <Row label="Subtotal" value={moneyEUR(subtotal)} />
          <div className="pt-3 mt-3 border-t border-neutral-200" />
          <Row
            label="Total"
            value={<span className="font-semibold">{moneyEUR(total)}</span>}
          />
        </div>

        <Link
          href={`/${lang}/gf-checkout`}
          className="mt-6 w-full h-11 inline-flex items-center justify-center rounded-xl border border-black bg-black text-white
                     text-[11px] font-semibold uppercase tracking-[0.18em]
                     hover:bg-white hover:text-black transition"
        >
          Proceed to GF checkout
        </Link>

        <p className="mt-3 text-[11px] text-neutral-400">
          Payment is processed via GF Woo/Monri checkout.
        </p>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
        {label}
      </p>
      <p className="text-sm text-neutral-800 text-right">{value}</p>
    </div>
  );
}
