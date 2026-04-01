"use client";

import { useMemo, useState } from "react";
import { useGfCart } from "@/_components/cart/GfCartProvider";

function toNumber(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function moneyEUR(v) {
  const n = toNumber(v, 0);
  return `€${n.toFixed(2)}`;
}

function reqTrim(v) {
  return String(v || "").trim();
}

function isValidEmail(v) {
  const s = reqTrim(v).toLowerCase();
  return !!s && s.includes("@") && s.includes(".");
}

export default function GfCheckoutClient({ lang }) {
  const { items, clearCart } = useGfCart();
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const [billing, setBilling] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    address_1: "",
    address_2: "",
    city: "",
    postcode: "",
    country: "HR",
  });

  const [shipSame, setShipSame] = useState(true);
  const [shipping, setShipping] = useState({
    first_name: "",
    last_name: "",
    address_1: "",
    address_2: "",
    city: "",
    postcode: "",
    country: "HR",
  });

  const subtotal = useMemo(() => {
    return (items || []).reduce((acc, it) => {
      const qty = Math.max(1, toNumber(it.qty, 1));
      const price = toNumber(it.price_cents, 0) / 100;
      return acc + qty * price;
    }, 0);
  }, [items]);

  function validate() {
    if (!items || items.length === 0) return "GF cart is empty.";

    const missingProductId = items.find((it) => !it.productId);
    if (missingProductId)
      return "Some GF cart items are missing productId. Re-add them.";

    const b = billing;
    if (!reqTrim(b.first_name)) return "Billing: first name required.";
    if (!reqTrim(b.last_name)) return "Billing: last name required.";
    if (!isValidEmail(b.email)) return "Billing: valid email required.";
    if (!reqTrim(b.phone)) return "Billing: phone required.";
    if (!reqTrim(b.address_1)) return "Billing: address required.";
    if (!reqTrim(b.city)) return "Billing: city required.";
    if (!reqTrim(b.postcode)) return "Billing: postcode required.";

    if (!shipSame) {
      const s = shipping;
      if (!reqTrim(s.first_name)) return "Shipping: first name required.";
      if (!reqTrim(s.last_name)) return "Shipping: last name required.";
      if (!reqTrim(s.address_1)) return "Shipping: address required.";
      if (!reqTrim(s.city)) return "Shipping: city required.";
      if (!reqTrim(s.postcode)) return "Shipping: postcode required.";
    }

    return "";
  }

  async function onPay() {
    setErr("");
    const v = validate();
    if (v) return setErr(v);

    setLoading(true);

    try {
      const res = await fetch("/api/gf/orders/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          billing,
          shipping: shipSame
            ? {
                first_name: billing.first_name,
                last_name: billing.last_name,
                address_1: billing.address_1,
                address_2: billing.address_2,
                city: billing.city,
                postcode: billing.postcode,
                country: billing.country,
              }
            : shipping,
          cartItems: items.map((it) => ({
            productId: it.productId,
            qty: Math.max(1, toNumber(it.qty, 1)),
            size: it.size || "",
          })),
        }),
      });

      const json = await res.json();
      if (!json?.ok) {
        setLoading(false);
        setErr(json?.error || "Failed to create GF order.");
        return;
      }

      window.location.href = json.payment_url;
    } catch {
      setLoading(false);
      setErr("Network error.");
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 border border-neutral-200 rounded-xl bg-white p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
          Items
        </p>

        <div className="mt-5 space-y-4">
          {(items || []).length === 0 ? (
            <p className="text-sm text-neutral-600">Your GF cart is empty.</p>
          ) : (
            items.map((it) => {
              const qty = Math.max(1, toNumber(it.qty, 1));
              const price = toNumber(it.price_cents, 0) / 100;
              const line = qty * price;

              return (
                <div
                  key={it.key}
                  className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">{it.name}</p>
                    <p className="text-xs text-neutral-500 mt-1">
                      Qty: {qty} × {moneyEUR(price)}
                      {it.size ? ` • Size: ${it.size}` : ""}
                    </p>
                  </div>
                  <p className="text-sm font-semibold">{moneyEUR(line)}</p>
                </div>
              );
            })
          )}
        </div>
      </div>

      <div>
        <div className="border border-neutral-200 rounded-xl bg-white p-6 mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
            Billing
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <input
                className="border px-3 py-2 rounded"
                placeholder="First name"
                value={billing.first_name}
                onChange={(e) =>
                  setBilling({ ...billing, first_name: e.target.value })
                }
              />
              <input
                className="border px-3 py-2 rounded"
                placeholder="Last name"
                value={billing.last_name}
                onChange={(e) =>
                  setBilling({ ...billing, last_name: e.target.value })
                }
              />
            </div>

            <input
              className="border px-3 py-2 rounded"
              placeholder="Email"
              type="email"
              value={billing.email}
              onChange={(e) =>
                setBilling({ ...billing, email: e.target.value })
              }
            />

            <input
              className="border px-3 py-2 rounded"
              placeholder="Phone"
              value={billing.phone}
              onChange={(e) =>
                setBilling({ ...billing, phone: e.target.value })
              }
            />

            <input
              className="border px-3 py-2 rounded"
              placeholder="Address"
              value={billing.address_1}
              onChange={(e) =>
                setBilling({ ...billing, address_1: e.target.value })
              }
            />

            <input
              className="border px-3 py-2 rounded"
              placeholder="Address 2 (optional)"
              value={billing.address_2}
              onChange={(e) =>
                setBilling({ ...billing, address_2: e.target.value })
              }
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                className="border px-3 py-2 rounded"
                placeholder="City"
                value={billing.city}
                onChange={(e) =>
                  setBilling({ ...billing, city: e.target.value })
                }
              />
              <input
                className="border px-3 py-2 rounded"
                placeholder="Postcode"
                value={billing.postcode}
                onChange={(e) =>
                  setBilling({ ...billing, postcode: e.target.value })
                }
              />
            </div>
          </div>
        </div>

        <div className="border border-neutral-200 rounded-xl bg-white p-6 mb-6">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={shipSame}
              onChange={(e) => setShipSame(e.target.checked)}
            />
            Shipping same as billing
          </label>

          {!shipSame ? (
            <div className="mt-4 grid grid-cols-1 gap-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <input
                  className="border px-3 py-2 rounded"
                  placeholder="First name"
                  value={shipping.first_name}
                  onChange={(e) =>
                    setShipping({ ...shipping, first_name: e.target.value })
                  }
                />
                <input
                  className="border px-3 py-2 rounded"
                  placeholder="Last name"
                  value={shipping.last_name}
                  onChange={(e) =>
                    setShipping({ ...shipping, last_name: e.target.value })
                  }
                />
              </div>
              <input
                className="border px-3 py-2 rounded"
                placeholder="Address"
                value={shipping.address_1}
                onChange={(e) =>
                  setShipping({ ...shipping, address_1: e.target.value })
                }
              />
              <input
                className="border px-3 py-2 rounded"
                placeholder="Address 2 (optional)"
                value={shipping.address_2}
                onChange={(e) =>
                  setShipping({ ...shipping, address_2: e.target.value })
                }
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  className="border px-3 py-2 rounded"
                  placeholder="City"
                  value={shipping.city}
                  onChange={(e) =>
                    setShipping({ ...shipping, city: e.target.value })
                  }
                />
                <input
                  className="border px-3 py-2 rounded"
                  placeholder="Postcode"
                  value={shipping.postcode}
                  onChange={(e) =>
                    setShipping({ ...shipping, postcode: e.target.value })
                  }
                />
              </div>
            </div>
          ) : null}
        </div>

        <div className="border border-neutral-200 rounded-xl bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
            Summary
          </p>
          <div className="mt-5 space-y-3 text-sm">
            <Row label="Subtotal" value={moneyEUR(subtotal)} />
            <div className="pt-3 mt-3 border-t border-neutral-200" />
            <Row
              label="Total"
              value={
                <span className="font-semibold">{moneyEUR(subtotal)}</span>
              }
            />
          </div>

          {err ? (
            <p className="mt-4 text-sm text-red-600 font-semibold">{err}</p>
          ) : null}

          <button
            type="button"
            onClick={onPay}
            disabled={loading || (items || []).length === 0}
            className={[
              "mt-6 w-full text-[11px] font-semibold uppercase tracking-[0.18em] py-3 rounded border transition",
              loading || (items || []).length === 0
                ? "border-neutral-300 text-neutral-400 cursor-not-allowed"
                : "border-black bg-black text-white hover:bg-white hover:text-black",
            ].join(" ")}
          >
            {loading ? "Redirecting…" : "Pay with Monri"}
          </button>
        </div>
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
