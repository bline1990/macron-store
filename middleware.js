import { NextResponse } from "next/server";

const HR_HOST = "fundus-sport.hr";
const BA_HOST = "fundus-sport.ba";

function isBaHost(host) {
  return (host || "").includes(BA_HOST);
}

function allowedLangs(host) {
  return isBaHost(host) ? ["ba", "en"] : ["hr", "en"];
}

function defaultLang(host) {
  return isBaHost(host) ? "ba" : "hr";
}

export function middleware(req) {
  const host = req.headers.get("host") || "";
  const url = req.nextUrl.clone();
  const pathname = url.pathname;

  // 1) Ne diraj Next internal, statiku i API
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname.endsWith(".png") ||
    pathname.endsWith(".jpg") ||
    pathname.endsWith(".jpeg") ||
    pathname.endsWith(".webp") ||
    pathname.endsWith(".svg") ||
    pathname.endsWith(".ico") ||
    pathname.endsWith(".css") ||
    pathname.endsWith(".js") ||
    pathname.endsWith(".map")
  ) {
    return NextResponse.next();
  }

  // 2) Ne diraj Woo proxied rute (da ne napraviš redirect loop)
  if (
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/my-account") ||
    pathname.startsWith("/wp-content") ||
    pathname.startsWith("/wp-includes") ||
    pathname.startsWith("/wp-json")
  ) {
    return NextResponse.next();
  }

  // 3) "/" -> default lang za domenu
  if (pathname === "/") {
    url.pathname = `/${defaultLang(host)}`;
    return NextResponse.redirect(url);
  }

  // 4) Validiraj "/:lang/..." po domeni
  const m = pathname.match(/^\/([a-z]{2})(\/|$)/);
  if (m) {
    const lang = m[1];
    const allowed = allowedLangs(host);

    if (!allowed.includes(lang)) {
      // prebaci na default i sačuvaj ostatak putanje
      const rest = pathname.slice(3) || "";
      url.pathname = `/${defaultLang(host)}${rest}`;
      return NextResponse.redirect(url);
    }
  } else {
    // Ako netko dođe na rutu bez jezika (npr. /club-shop), prebaci na default lang
    url.pathname = `/${defaultLang(host)}${pathname}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

// 5) Matcher: radi za sve osim poznatih izuzetaka.
// (Ne možeš ovdje fino filtrirati ekstenzije, zato gore imamo ručne guardove.)
export const config = {
  matcher: ["/:path*"],
};
