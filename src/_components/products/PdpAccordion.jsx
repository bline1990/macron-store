"use client";

import { useState } from "react";

function Section({ title, open, onToggle, children }) {
  return (
    <div className="border border-neutral-200 rounded-lg overflow-hidden bg-white">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-4"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-800">
          {title}
        </span>
        <span className="text-neutral-500">{open ? "–" : "+"}</span>
      </button>

      {open && (
        <div className="px-4 pb-4 text-sm text-neutral-600">{children}</div>
      )}
    </div>
  );
}

export default function PdpAccordion({ product }) {
  const [openKey, setOpenKey] = useState("details");

  return (
    <div className="mt-8 space-y-3">
      <Section
        title="Details"
        open={openKey === "details"}
        onToggle={() => setOpenKey(openKey === "details" ? "" : "details")}
      >
        <p className="leading-6">
          Placeholder details. Kasnije: materijal, fit, brand info, sport, itd.
        </p>
      </Section>

      <Section
        title="Delivery"
        open={openKey === "delivery"}
        onToggle={() => setOpenKey(openKey === "delivery" ? "" : "delivery")}
      >
        <p className="leading-6">
          Placeholder delivery info. Kasnije: HR/BA shipping rules + price
          tiers.
        </p>
      </Section>

      <Section
        title="Returns"
        open={openKey === "returns"}
        onToggle={() => setOpenKey(openKey === "returns" ? "" : "returns")}
      >
        <p className="leading-6">
          Placeholder returns policy. Kasnije: Woo pages / legal pages.
        </p>
      </Section>
    </div>
  );
}
