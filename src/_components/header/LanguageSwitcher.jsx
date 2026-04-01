"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const HR_HOST = "fundus-sport.hr";
const BA_HOST = "fundus-sport.ba";

function isBaHost() {
  if (typeof window === "undefined") return false;
  return window.location.host.includes(BA_HOST);
}

function getDefaultLangForHost() {
  return isBaHost() ? "ba" : "hr";
}

function splitPath(pathname) {
  // očekujemo /:lang/...
  const parts = pathname.split("/").filter(Boolean);
  const lang = parts[0] || "";
  const rest = parts.slice(1); // ostatak putanje bez lang
  return { lang, rest };
}

export default function LanguageSwitcher() {
  const pathname = usePathname();

  const { currentLang, restPath, defaultLang, options } = useMemo(() => {
    const { lang, rest } = splitPath(pathname || "/");
    const def = getDefaultLangForHost();

    // allowed langs by host
    const allowed = isBaHost() ? ["ba", "en"] : ["hr", "en"];

    return {
      currentLang: allowed.includes(lang) ? lang : def,
      restPath: rest,
      defaultLang: def,
      options: allowed,
    };
  }, [pathname]);

  function buildHref(targetLang) {
    const rest = restPath.length ? `/${restPath.join("/")}` : "";
    return `/${targetLang}${rest}`;
  }

  return (
    <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]">
      {options.map((lng, idx) => (
        <span key={lng} className="flex items-center gap-3">
          <Link
            href={buildHref(lng)}
            className={`hover:underline underline-offset-4 ${
              lng === currentLang
                ? "text-white"
                : "text-white/70 hover:text-white"
            }`}
            aria-current={lng === currentLang ? "page" : undefined}
          >
            {{ hr: "HR", en: "EN", ba: "BA" }[lng] || lng.toUpperCase()}
          </Link>

          {idx !== options.length - 1 && (
            <span className="text-white/30">|</span>
          )}
        </span>
      ))}
    </div>
  );
}
