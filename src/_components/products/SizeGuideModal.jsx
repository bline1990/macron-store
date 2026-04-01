"use client";

import { useEffect } from "react";

export default function SizeGuideModal({ open, onClose }) {
  // ESC + lock scroll
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 z-90" onClick={onClose} />

      {/* Modal */}
      <div
        className="fixed inset-0 z-100 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Size Guide"
      >
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
              Size Guide
            </p>

            <button
              type="button"
              onClick={onClose}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600 hover:text-black"
            >
              Close ✕
            </button>
          </div>

          {/* Content */}
          <div className="px-6 py-5">
            <p className="text-sm text-neutral-600 leading-6">
              Placeholder tablica. Kasnije ćemo ovo napuniti iz Macron/Woo data
              (npr. po kategoriji: shirt/shorts/jacket).
            </p>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-sm border border-neutral-200">
                <thead className="bg-neutral-50">
                  <tr>
                    <th className="text-left px-4 py-3 border-b border-neutral-200">
                      Size
                    </th>
                    <th className="text-left px-4 py-3 border-b border-neutral-200">
                      Chest (cm)
                    </th>
                    <th className="text-left px-4 py-3 border-b border-neutral-200">
                      Waist (cm)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { s: "XS", c: "84–88", w: "68–72" },
                    { s: "S", c: "88–92", w: "72–76" },
                    { s: "M", c: "92–96", w: "76–80" },
                    { s: "L", c: "96–100", w: "80–84" },
                    { s: "XL", c: "100–104", w: "84–88" },
                    { s: "XXL", c: "104–110", w: "88–94" },
                  ].map((row) => (
                    <tr key={row.s} className="border-b border-neutral-200">
                      <td className="px-4 py-3 font-semibold">{row.s}</td>
                      <td className="px-4 py-3">{row.c}</td>
                      <td className="px-4 py-3">{row.w}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-xs text-neutral-500">
              Tip: ako si između veličina, uzmi veću. (placeholder)
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
