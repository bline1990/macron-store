"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import TopBar from "./TopBar";
import MobileDrawerSimple from "./MobileDrawerSimple";
import { IconCart } from "@/_components/icons/Icons";
import CartBadgeSmart from "@/_components/cart/CartBadgeSmart";

export default function Header({ lang, dict }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  const isGf = pathname.includes("/gf") || pathname.includes("/gf-");

  const cartHref = isGf ? `/${lang}/gf-cart ` : `/${lang}/cart`;

  const NAV = [
    {
      key: "clubShop",
      label: dict?.nav?.clubShop || "Club Shop",
      href: `/${lang}/club-shop`,
    },
    {
      key: "snrTeamwear",
      label: dict?.nav?.snrTeamwear || "SNR Teamwear",
      href: `/${lang}/teamwear`,
    },
    {
      key: "snrEssentials",
      label: dict?.nav?.snrEssentials || "SNR Essentials",
      href: `/${lang}/essentials `,
    },
    {
      key: "customization",
      label: dict?.nav?.customization || "Personaliziraj opremu",
      href: `/${lang}/customization`,
    },
    {
      key: "camps",
      label: dict?.nav?.camps || "Gran-Futbolista",
      href: `/${lang}/gran-futbolista `,
    },
    { key: "shop", label: "Shop", href: `/${lang}/shop` },
  ];

  return (
    <header className="sticky top-0 z-50 bg-black text-white">
      <TopBar lang={lang} dict={dict} />

      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-3">
          {/* Logo */}
          <div className="shrink-0 flex items-center">
            <Link
              href={`/${lang}`}
              aria-label="Macron Zagreb"
              className="block"
            >
              <Image
                src="/macron-zagreb-logo.jpg"
                alt="Macron Zagreb"
                width={220}
                height={60}
                priority
                className="h-8 w-auto object-contain sm:h-9 lg:h-10 max-w-35 sm:max-w-42.5 lg:max-w-55"
              />
            </Link>
          </div>

          {/* DESKTOP NAV */}
          <nav
            className="hidden md:flex flex-1 items-center justify-center lg:justify-start md:pl-7
                       gap-8 lg:gap-10 text-[11px] lg:text-xs font-semibold uppercase tracking-[0.18em]"
            aria-label="Primary"
          >
            {NAV.map((it) => (
              <Link
                key={it.key}
                href={it.href}
                className="text-white/85 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded"
              >
                {it.label}
              </Link>
            ))}
          </nav>

          {/* MOBILE */}
          <div className="md:hidden flex-1 flex justify-center">
            <button
              type="button"
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 hover:text-white whitespace-nowrap"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              ☰ Menu
            </button>
          </div>

          {/* Right actions */}
          <div className="shrink-0 flex items-center gap-3 sm:gap-4 lg:gap-5 ml-auto">
            <Link
              href={cartHref}
              className="relative p-2 rounded-md text-white/85 hover:text-white hover:bg-white/10 transition"
              aria-label={dict?.common?.cart || "Cart"}
            >
              <IconCart />
              <CartBadgeSmart />
            </Link>
          </div>
        </div>
      </div>

      <MobileDrawerSimple
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lang={lang}
        dict={dict}
        navItems={NAV}
      />
    </header>
  );
}
