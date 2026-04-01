"use client";

import { useEffect, useCallback } from "react";
import Link from "next/link";
import { IconCart, IconSearch } from "@/_components/icons/Icons";

export default function MobileDrawerSimple({
  open,
  onClose,
  lang,
  dict,
  navItems,
}) {
  const handleClose = useCallback(() => onClose?.(), [onClose]);

  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, handleClose]);

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 z-70" onClick={handleClose} />

      {/* Panel */}
      <div className="fixed inset-y-0 left-0 w-full max-w-105 bg-black text-white z-80 shadow-2xl border-r border-white/10">
        {/* Top */}
        <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
          <Link
            href={`/${lang}`}
            className="font-bold tracking-wide text-lg"
            onClick={handleClose}
          >
            MACRON
          </Link>

          <button
            type="button"
            onClick={handleClose}
            className="text-white/70 hover:text-white text-xs tracking-[0.2em] uppercase"
          >
            {dict?.common?.close || "Close"} ✕
          </button>
        </div>

        {/* Quick links */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
          <Link
            href={`/${lang}/search`}
            onClick={handleClose}
            className="p-2 rounded-md text-white/85 hover:text-white hover:bg-white/10 transition"
            aria-label={dict?.common?.search || "Search"}
          >
            <IconSearch />
          </Link>

          <Link
            href={`/${lang}/cart`}
            onClick={handleClose}
            className="p-2 rounded-md text-white/85 hover:text-white hover:bg-white/10 transition"
            aria-label={dict?.common?.cart || "Cart"}
          >
            <IconCart />
          </Link>
        </div>

        {/* Links */}
        <nav
          className="px-5 py-5 overflow-auto max-h-[calc(100vh-120px)]"
          aria-label="Mobile"
        >
          <ul className="space-y-2">
            {navItems.map((it) => (
              <li key={it.key}>
                <Link
                  href={it.href}
                  onClick={handleClose}
                  className="block border border-white/10 rounded-lg px-4 py-4 hover:bg-white/5 transition"
                >
                  <p className="text-sm font-semibold tracking-[0.18em] uppercase text-white/90">
                    {it.label}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
