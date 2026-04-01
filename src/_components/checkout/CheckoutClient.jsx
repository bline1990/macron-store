"use client";

import { useMemo, useState } from "react";
import { useCart } from "@/_components/cart/CartProvider";

const TEXT = {
  hr: {
    items: "Stavke",
    cartEmpty: "Košarica je prazna.",
    qty: "Kol.",
    size: "Veličina",
    customerType: "Vrsta kupca",
    b2c: "B2C",
    b2b: "B2B",
    billingDetails: "Podaci za račun",
    firstName: "Ime",
    lastName: "Prezime",
    email: "Email",
    phone: "Telefon",
    companyName: "Naziv tvrtke",
    vatId: "OIB / VAT ID",
    address: "Adresa",
    address2: "Adresa 2 (opcionalno)",
    city: "Grad",
    postcode: "Poštanski broj",
    shippingSame: "Dostava ista kao račun",
    shippingFirstName: "Ime",
    shippingLastName: "Prezime",
    shippingCompany: "Tvrtka (opcionalno)",
    shippingAddress: "Adresa",
    shippingAddress2: "Adresa 2 (opcionalno)",
    shippingCity: "Grad",
    shippingPostcode: "Poštanski broj",
    summary: "Sažetak",
    subtotal: "Međuzbroj",
    discount: "Popust",
    total: "Ukupno",
    placeOrder: "Potvrdi narudžbu",
    placing: "Obrada...",
    serverNote:
      "Konačan iznos potvrđuje se na serveru (provjera zalihe/cijene).",

    errCartEmpty: "Košarica je prazna.",
    errMissingProduct:
      "Nekim artiklima nedostaje productId. Dodaj ih ponovno u košaricu.",
    errBillingFirstName: "Račun: ime je obavezno.",
    errBillingLastName: "Račun: prezime je obavezno.",
    errBillingEmail: "Račun: ispravan email je obavezan.",
    errBillingPhone: "Račun: telefon je obavezan.",
    errBillingAddress: "Račun: adresa je obavezna.",
    errBillingCity: "Račun: grad je obavezan.",
    errBillingPostcode: "Račun: poštanski broj je obavezan.",
    errBillingCountry: "Račun: država je obavezna.",
    errB2BCompany: "B2B: naziv tvrtke je obavezan.",
    errB2BVat: "B2B: OIB / VAT ID je obavezan.",
    errShippingFirstName: "Dostava: ime je obavezno.",
    errShippingLastName: "Dostava: prezime je obavezno.",
    errShippingAddress: "Dostava: adresa je obavezna.",
    errShippingCity: "Dostava: grad je obavezan.",
    errShippingPostcode: "Dostava: poštanski broj je obavezan.",
    errShippingCountry: "Dostava: država je obavezna.",
    errCreateOrder: "Kreiranje narudžbe nije uspjelo.",
    errNetwork: "Greška mreže.",
  },

  en: {
    items: "Items",
    cartEmpty: "Your cart is empty.",
    qty: "Qty",
    size: "Size",
    customerType: "Customer type",
    b2c: "B2C",
    b2b: "B2B",
    billingDetails: "Billing details",
    firstName: "First name",
    lastName: "Last name",
    email: "Email",
    phone: "Phone",
    companyName: "Company name",
    vatId: "VAT ID / OIB",
    address: "Address",
    address2: "Address 2 (optional)",
    city: "City",
    postcode: "Postcode",
    shippingSame: "Shipping same as billing",
    shippingFirstName: "First name",
    shippingLastName: "Last name",
    shippingCompany: "Company (optional)",
    shippingAddress: "Address",
    shippingAddress2: "Address 2 (optional)",
    shippingCity: "City",
    shippingPostcode: "Postcode",
    summary: "Summary",
    subtotal: "Subtotal",
    discount: "Discount",
    total: "Total",
    placeOrder: "Place order",
    placing: "Placing...",
    serverNote:
      "Final total is confirmed on the server (stock/price validation).",

    errCartEmpty: "Cart is empty.",
    errMissingProduct:
      "Some cart items are missing productId. Please re-add items.",
    errBillingFirstName: "Billing: first name is required.",
    errBillingLastName: "Billing: last name is required.",
    errBillingEmail: "Billing: valid email is required.",
    errBillingPhone: "Billing: phone is required.",
    errBillingAddress: "Billing: address is required.",
    errBillingCity: "Billing: city is required.",
    errBillingPostcode: "Billing: postcode is required.",
    errBillingCountry: "Billing: country is required.",
    errB2BCompany: "B2B: company name is required.",
    errB2BVat: "B2B: VAT ID (OIB/VAT) is required.",
    errShippingFirstName: "Shipping: first name is required.",
    errShippingLastName: "Shipping: last name is required.",
    errShippingAddress: "Shipping: address is required.",
    errShippingCity: "Shipping: city is required.",
    errShippingPostcode: "Shipping: postcode is required.",
    errShippingCountry: "Shipping: country is required.",
    errCreateOrder: "Failed to create order.",
    errNetwork: "Network error.",
  },
};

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

function reqTrim(v) {
  return String(v || "").trim();
}

function isValidEmail(v) {
  const s = reqTrim(v).toLowerCase();
  return !!s && s.includes("@") && s.includes(".");
}

export default function CheckoutClient({ lang = "hr", profile }) {
  const t = TEXT[lang] || TEXT.hr;
  const { items } = useCart();

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const [customerType, setCustomerType] = useState(
    profile?.company_name || profile?.vat_id ? "b2b" : "b2c",
  );

  const [billing, setBilling] = useState({
    first_name: reqTrim(profile?.full_name || "").split(" ")[0] || "",
    last_name:
      reqTrim(profile?.full_name || "")
        .split(" ")
        .slice(1)
        .join(" ") || "",
    email: profile?.email || "",
    phone: profile?.phone || "",
    company: profile?.company_name || "",
    vat_id: profile?.vat_id || "",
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
    company: "",
    address_1: "",
    address_2: "",
    city: "",
    postcode: "",
    country: "HR",
  });

  const discountRate = Number(profile?.discount_rate || 0);

  const subtotal = useMemo(() => {
    return (items || []).reduce((acc, it) => {
      const qty = Math.max(1, toNumber(it.qty, 1));
      const price = unitPriceEUR(it);
      return acc + qty * price;
    }, 0);
  }, [items]);

  const discountTotal = useMemo(
    () => subtotal * discountRate,
    [subtotal, discountRate],
  );

  const total = useMemo(
    () => Math.max(0, subtotal - discountTotal),
    [subtotal, discountTotal],
  );

  function validateForm() {
    if (!items || items.length === 0) return t.errCartEmpty;

    const missingProductId = items.find((it) => !it.productId);
    if (missingProductId) return t.errMissingProduct;

    const b = billing;

    if (!reqTrim(b.first_name)) return t.errBillingFirstName;
    if (!reqTrim(b.last_name)) return t.errBillingLastName;
    if (!isValidEmail(b.email)) return t.errBillingEmail;
    if (!reqTrim(b.phone)) return t.errBillingPhone;
    if (!reqTrim(b.address_1)) return t.errBillingAddress;
    if (!reqTrim(b.city)) return t.errBillingCity;
    if (!reqTrim(b.postcode)) return t.errBillingPostcode;
    if (!reqTrim(b.country)) return t.errBillingCountry;

    if (customerType === "b2b") {
      if (!reqTrim(b.company)) return t.errB2BCompany;
      if (!reqTrim(b.vat_id)) return t.errB2BVat;
    }

    if (!shipSame) {
      const s = shipping;
      if (!reqTrim(s.first_name)) return t.errShippingFirstName;
      if (!reqTrim(s.last_name)) return t.errShippingLastName;
      if (!reqTrim(s.address_1)) return t.errShippingAddress;
      if (!reqTrim(s.city)) return t.errShippingCity;
      if (!reqTrim(s.postcode)) return t.errShippingPostcode;
      if (!reqTrim(s.country)) return t.errShippingCountry;
    }

    return "";
  }

  async function onPlaceOrder() {
    setErr("");

    const v = validateForm();
    if (v) {
      setErr(v);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/orders/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          currency: "EUR",
          customer_type: customerType,
          billing,
          shipping: shipSame
            ? {
                first_name: billing.first_name,
                last_name: billing.last_name,
                company: billing.company,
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

      if (!json.ok) {
        setLoading(false);
        setErr(json.error || t.errCreateOrder);
        return;
      }

      window.location.href = json.payment_url;
    } catch (e) {
      setLoading(false);
      setErr(t.errNetwork);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 border border-neutral-200 rounded-xl bg-white p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
          {t.items}
        </p>

        <div className="mt-5 space-y-4">
          {(items || []).length === 0 ? (
            <p className="text-sm text-neutral-600">{t.cartEmpty}</p>
          ) : (
            items.map((it) => {
              const price = unitPriceEUR(it);
              const qty = Math.max(1, toNumber(it.qty, 1));
              const line = price * qty;

              return (
                <div
                  key={it.key}
                  className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">{it.name}</p>
                    <p className="text-xs text-neutral-500 mt-1">
                      {t.qty}: {qty} × {moneyEUR(price)}
                      {it.size ? ` • ${t.size}: ${it.size}` : ""}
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
            {t.customerType}
          </p>

          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => setCustomerType("b2c")}
              className={[
                "flex-1 text-[11px] font-semibold uppercase tracking-[0.18em] py-3 rounded border transition",
                customerType === "b2c"
                  ? "border-black bg-black text-white"
                  : "border-neutral-300 bg-white hover:border-black",
              ].join(" ")}
              disabled={loading}
            >
              {t.b2c}
            </button>
            <button
              type="button"
              onClick={() => setCustomerType("b2b")}
              className={[
                "flex-1 text-[11px] font-semibold uppercase tracking-[0.18em] py-3 rounded border transition",
                customerType === "b2b"
                  ? "border-black bg-black text-white"
                  : "border-neutral-300 bg-white hover:border-black",
              ].join(" ")}
              disabled={loading}
            >
              {t.b2b}
            </button>
          </div>
        </div>

        <div className="border border-neutral-200 rounded-xl bg-white p-6 mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
            {t.billingDetails}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder={t.firstName}
                value={billing.first_name}
                onChange={(e) =>
                  setBilling({ ...billing, first_name: e.target.value })
                }
                className="border px-3 py-2 rounded"
                disabled={loading}
              />
              <input
                placeholder={t.lastName}
                value={billing.last_name}
                onChange={(e) =>
                  setBilling({ ...billing, last_name: e.target.value })
                }
                className="border px-3 py-2 rounded"
                disabled={loading}
              />
            </div>

            <input
              placeholder={t.email}
              type="email"
              value={billing.email}
              onChange={(e) =>
                setBilling({ ...billing, email: e.target.value })
              }
              className="border px-3 py-2 rounded"
              disabled={loading}
            />

            <input
              placeholder={t.phone}
              value={billing.phone}
              onChange={(e) =>
                setBilling({ ...billing, phone: e.target.value })
              }
              className="border px-3 py-2 rounded"
              disabled={loading}
            />

            {customerType === "b2b" && (
              <>
                <input
                  placeholder={t.companyName}
                  value={billing.company}
                  onChange={(e) =>
                    setBilling({ ...billing, company: e.target.value })
                  }
                  className="border px-3 py-2 rounded"
                  disabled={loading}
                />
                <input
                  placeholder={t.vatId}
                  value={billing.vat_id}
                  onChange={(e) =>
                    setBilling({ ...billing, vat_id: e.target.value })
                  }
                  className="border px-3 py-2 rounded"
                  disabled={loading}
                />
              </>
            )}

            <input
              placeholder={t.address}
              value={billing.address_1}
              onChange={(e) =>
                setBilling({ ...billing, address_1: e.target.value })
              }
              className="border px-3 py-2 rounded"
              disabled={loading}
            />

            <input
              placeholder={t.address2}
              value={billing.address_2}
              onChange={(e) =>
                setBilling({ ...billing, address_2: e.target.value })
              }
              className="border px-3 py-2 rounded"
              disabled={loading}
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder={t.city}
                value={billing.city}
                onChange={(e) =>
                  setBilling({ ...billing, city: e.target.value })
                }
                className="border px-3 py-2 rounded"
                disabled={loading}
              />
              <input
                placeholder={t.postcode}
                value={billing.postcode}
                onChange={(e) =>
                  setBilling({ ...billing, postcode: e.target.value })
                }
                className="border px-3 py-2 rounded"
                disabled={loading}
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
              disabled={loading}
            />
            {t.shippingSame}
          </label>

          {!shipSame && (
            <div className="mt-4 grid grid-cols-1 gap-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder={t.shippingFirstName}
                  value={shipping.first_name}
                  onChange={(e) =>
                    setShipping({ ...shipping, first_name: e.target.value })
                  }
                  className="border px-3 py-2 rounded"
                  disabled={loading}
                />
                <input
                  placeholder={t.shippingLastName}
                  value={shipping.last_name}
                  onChange={(e) =>
                    setShipping({ ...shipping, last_name: e.target.value })
                  }
                  className="border px-3 py-2 rounded"
                  disabled={loading}
                />
              </div>

              <input
                placeholder={t.shippingCompany}
                value={shipping.company}
                onChange={(e) =>
                  setShipping({ ...shipping, company: e.target.value })
                }
                className="border px-3 py-2 rounded"
                disabled={loading}
              />

              <input
                placeholder={t.shippingAddress}
                value={shipping.address_1}
                onChange={(e) =>
                  setShipping({ ...shipping, address_1: e.target.value })
                }
                className="border px-3 py-2 rounded"
                disabled={loading}
              />

              <input
                placeholder={t.shippingAddress2}
                value={shipping.address_2}
                onChange={(e) =>
                  setShipping({ ...shipping, address_2: e.target.value })
                }
                className="border px-3 py-2 rounded"
                disabled={loading}
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder={t.shippingCity}
                  value={shipping.city}
                  onChange={(e) =>
                    setShipping({ ...shipping, city: e.target.value })
                  }
                  className="border px-3 py-2 rounded"
                  disabled={loading}
                />
                <input
                  placeholder={t.shippingPostcode}
                  value={shipping.postcode}
                  onChange={(e) =>
                    setShipping({ ...shipping, postcode: e.target.value })
                  }
                  className="border px-3 py-2 rounded"
                  disabled={loading}
                />
              </div>
            </div>
          )}
        </div>

        <div className="border border-neutral-200 rounded-xl bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
            {t.summary}
          </p>

          <div className="mt-5 space-y-3 text-sm">
            <Row label={t.subtotal} value={moneyEUR(subtotal)} />
            <Row
              label={`${t.discount} (${Math.round(discountRate * 100)}%)`}
              value={`- ${moneyEUR(discountTotal)}`}
            />
            <div className="pt-3 mt-3 border-t border-neutral-200" />
            <Row
              label={t.total}
              value={<span className="font-semibold">{moneyEUR(total)}</span>}
            />
          </div>

          {err && (
            <p className="mt-4 text-sm text-red-600 font-semibold">{err}</p>
          )}

          <button
            type="button"
            onClick={onPlaceOrder}
            disabled={loading || (items || []).length === 0}
            className={[
              "mt-6 w-full text-[11px] font-semibold uppercase tracking-[0.18em] py-3 rounded border transition",
              loading || (items || []).length === 0
                ? "border-neutral-300 text-neutral-400 cursor-not-allowed"
                : "border-black bg-black text-white hover:bg-white hover:text-black",
            ].join(" ")}
          >
            {loading ? t.placing : t.placeOrder}
          </button>

          <p className="mt-2 text-[11px] text-neutral-400">{t.serverNote}</p>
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
