"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import Link from "next/link";

import { CLUBS } from "@/_lib/clubData";
import { GROUPS } from "./ClubGroups";
import { TEAMWEAR_SPORTS_MENU } from "@/_lib/teamwearSportsMenu";
import { ESSENTIALS_MENU } from "@/_lib/essentialsMenu";
import { JNR_TEAMWEAR_MENU } from "@/_lib/jnrTeamwearMenu";
import { JNR_ESSENTIALS_MENU } from "@/_lib/jnrEssentialsMenu";
import { IconCart, IconSearch } from "@/_components/icons/Icons";

function firstLetter(name) {
  return (name?.trim()?.[0] || "").toUpperCase();
}

function slugifyClub(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[čć]/g, "c")
    .replace(/đ/g, "d")
    .replace(/š/g, "s")
    .replace(/ž/g, "z")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

function t(dict, key, fallback = "") {
  return key.split(".").reduce((a, k) => a?.[k], dict) ?? fallback;
}
function DrawerSection({ title, count, open, onToggle, children }) {
  return (
    <div className="border border-white/10 rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-4 bg-black"
      >
        <span className="text-sm font-semibold tracking-[0.18em] uppercase">
          {title}
        </span>

        <span className="text-xs text-white/60">
          {typeof count === "number" ? count : ""} {open ? "–" : "+"}
        </span>
      </button>

      {open && <div className="px-4 pb-4 pt-1">{children}</div>}
    </div>
  );
}

function MenuList({ items = [], onClose }) {
  return (
    <ul className="space-y-2 text-sm leading-6">
      {items.map((it) => (
        <li key={it.href} className="truncate">
          <Link
            href={it.href}
            className="text-white/90 hover:text-white hover:underline underline-offset-4"
            onClick={onClose}
          >
            {it.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function MobileDrawer({
  lang,
  dict,
  open,
  onClose,
  initialKey = "club",
}) {
  const [openKey, setOpenKey] = useState(initialKey);

  // ✅ helper: main section is open if itself OR any child is open
  const isMainOpen = (main) =>
    openKey === main || openKey.startsWith(`${main}-`);
  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  // ESC close + lock scroll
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

  const clubs = useMemo(
    () => [...CLUBS].sort((a, b) => a.localeCompare(b, "hr")),
    [],
  );

  const clubGroups = useMemo(() => {
    return GROUPS.map((g) => ({
      key: g.key,
      title: g.title,
      items: clubs
        .filter((c) => g.letters.includes(firstLetter(c)))
        .map((club) => ({
          label: club,
          href: `/${lang}/club-shop/${slugifyClub(club)}`,
        })),
    }));
  }, [clubs, lang]);

  const snrTeamwear = useMemo(() => {
    // 1 sekcija, unutra sports linkovi koji idu na /shop?sport=...
    return [
      {
        title: dict?.nav?.snrTeamwear || "SNR Teamwear",
        items: TEAMWEAR_SPORTS_MENU.map((it) => ({
          label: t(dict, it.titleKey, it.key),
          href: it.href(lang),
        })),
      },
    ];
  }, [lang, dict]);

  const snrEssentials = useMemo(() => {
    return [
      {
        title: dict?.nav?.snrEssentials || "SNR Essentials",
        items: ESSENTIALS_MENU.map((it) => ({
          label: t(dict, it.titleKey, it.key),
          href: it.href(lang),
        })),
      },
    ];
  }, [lang, dict]);

  const jnrTeamwear = useMemo(() => {
    return [
      {
        title: dict?.nav?.jnrTeamwear || "JNR Teamwear",
        items: JNR_TEAMWEAR_MENU.map((it) => ({
          label: t(dict, it.titleKey, it.key),
          href: it.href(lang),
        })),
      },
    ];
  }, [lang, dict]);

  // ✅ JNR ESSENTIALS (flat list items)
  const jnrEssentials = useMemo(() => {
    const first = Array.isArray(JNR_ESSENTIALS_MENU)
      ? JNR_ESSENTIALS_MENU[0]
      : null;
    const items = Array.isArray(first?.items) ? first.items : [];

    return items.map((it) => ({
      label: t(dict, it.titleKey, it.key),
      href: it.href(lang),
    }));
  }, [lang, dict]);

  // ✅ bitno: ako nije open, ne renderaj ništa (da ne stoji preko stranice)
  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 z-70" onClick={handleClose} />

      {/* Drawer panel */}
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
            Close ✕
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

        {/* Content */}
        <div className="px-5 py-5 overflow-auto max-h-[calc(100vh-120px)] space-y-4">
          {/* CLUB SHOP */}
          <DrawerSection
            title="Club Shop"
            count={clubs.length}
            open={isMainOpen("club")}
            onToggle={() => setOpenKey(isMainOpen("club") ? "" : "club")}
          >
            <div className="space-y-3">
              {clubGroups.map((g) => (
                <DrawerSection
                  key={g.key}
                  title={g.title}
                  count={g.items.length}
                  open={openKey === `club-${g.key}`}
                  onToggle={() =>
                    setOpenKey(
                      openKey === `club-${g.key}` ? "club" : `club-${g.key}`,
                    )
                  }
                >
                  <MenuList items={g.items} onClose={handleClose} />
                </DrawerSection>
              ))}

              <div className="pt-4 border-t border-white/10">
                <Link
                  href={`/${lang}/club-shop`}
                  className="text-sm font-semibold tracking-wide text-white/90 hover:text-white hover:underline underline-offset-4"
                  onClick={handleClose}
                >
                  View all clubs →
                </Link>
              </div>
            </div>
          </DrawerSection>

          {/* SNR TEAMWEAR */}
          <DrawerSection
            title="SNR Teamwear"
            count={snrTeamwear.length}
            open={isMainOpen("snr-teamwear")}
            onToggle={() =>
              setOpenKey(isMainOpen("snr-teamwear") ? "" : "snr-teamwear")
            }
          >
            <div className="space-y-3">
              {snrTeamwear.map((sec) => (
                <DrawerSection
                  key={sec.title}
                  title={sec.title}
                  count={sec.items.length}
                  open={openKey === `snr-teamwear-${sec.title}`}
                  onToggle={() =>
                    setOpenKey(
                      openKey === `snr-teamwear-${sec.title}`
                        ? "snr-teamwear"
                        : `snr-teamwear-${sec.title}`,
                    )
                  }
                >
                  <MenuList items={sec.items} onClose={handleClose} />
                </DrawerSection>
              ))}

              <div className="pt-4 border-t border-white/10">
                <Link
                  href={`/${lang}/teamwear`}
                  className="text-sm font-semibold tracking-wide text-white/90 hover:text-white hover:underline underline-offset-4"
                  onClick={handleClose}
                >
                  View all SNR Teamwear →
                </Link>
              </div>
            </div>
          </DrawerSection>

          {/* SNR ESSENTIALS */}
          <DrawerSection
            title="SNR Essentials"
            count={snrEssentials.length}
            open={isMainOpen("snr-essentials")}
            onToggle={() =>
              setOpenKey(isMainOpen("snr-essentials") ? "" : "snr-essentials")
            }
          >
            <div className="space-y-3">
              {snrEssentials.map((sec) => (
                <DrawerSection
                  key={sec.title}
                  title={sec.title}
                  count={sec.items.length}
                  open={openKey === `snr-essentials-${sec.title}`}
                  onToggle={() =>
                    setOpenKey(
                      openKey === `snr-essentials-${sec.title}`
                        ? "snr-essentials"
                        : `snr-essentials-${sec.title}`,
                    )
                  }
                >
                  <MenuList items={sec.items} onClose={handleClose} />
                </DrawerSection>
              ))}

              <div className="pt-4 border-t border-white/10">
                <Link
                  href={`/${lang}/essentials`}
                  className="text-sm font-semibold tracking-wide text-white/90 hover:text-white hover:underline underline-offset-4"
                  onClick={handleClose}
                >
                  View all SNR Essentials →
                </Link>
              </div>
            </div>
          </DrawerSection>

          {/* JNR TEAMWEAR */}
          <DrawerSection
            title="JNR Teamwear"
            count={jnrTeamwear.length}
            open={isMainOpen("jnr-teamwear")}
            onToggle={() =>
              setOpenKey(isMainOpen("jnr-teamwear") ? "" : "jnr-teamwear")
            }
          >
            <div className="space-y-3">
              {jnrTeamwear.map((sec) => (
                <DrawerSection
                  key={sec.title}
                  title={sec.title}
                  count={sec.items.length}
                  open={openKey === `jnr-teamwear-${sec.title}`}
                  onToggle={() =>
                    setOpenKey(
                      openKey === `jnr-teamwear-${sec.title}`
                        ? "jnr-teamwear"
                        : `jnr-teamwear-${sec.title}`,
                    )
                  }
                >
                  <MenuList items={sec.items} onClose={handleClose} />
                </DrawerSection>
              ))}

              <div className="pt-4 border-t border-white/10">
                <Link
                  href={`/${lang}/jnr-teamwear`}
                  className="text-sm font-semibold tracking-wide text-white/90 hover:text-white hover:underline underline-offset-4"
                  onClick={handleClose}
                >
                  View all JNR Teamwear →
                </Link>
              </div>
            </div>
          </DrawerSection>

          {/* JNR ESSENTIALS */}
          <DrawerSection
            title={dict?.nav?.jnrEssentials || "JNR Essentials"}
            count={jnrEssentials.length}
            open={isMainOpen("jnr-essentials")}
            onToggle={() =>
              setOpenKey(isMainOpen("jnr-essentials") ? "" : "jnr-essentials")
            }
          >
            <MenuList items={jnrEssentials} onClose={handleClose} />

            <div className="pt-4 border-t border-white/10">
              <Link
                href={`/${lang}/jnr-essentials`}
                className="text-sm font-semibold tracking-wide text-white/90 hover:text-white hover:underline underline-offset-4"
                onClick={handleClose}
              >
                {dict?.menus?.viewAllJnrEssentials || "View all JNR Essentials"}{" "}
                →
              </Link>
            </div>
          </DrawerSection>

          {/* New / Sale */}
          <div className="pt-4 border-t border-white/10 space-y-3">
            <Link
              href={`/${lang}/category/new`}
              className="block text-sm font-semibold tracking-wide text-white/90 hover:text-white hover:underline underline-offset-4"
              onClick={handleClose}
            >
              {dict?.nav?.new || "New"}
            </Link>
            <Link
              href={`/${lang}/category/sale`}
              className="block text-sm font-semibold tracking-wide text-white/90 hover:text-white hover:underline underline-offset-4"
              onClick={handleClose}
            >
              {dict?.nav?.sale || "Sale"}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
