import Image from "next/image";
import Link from "next/link";

function ensurePage1(href) {
  // href je tipa "/shop?sport=football" ili "/shop"
  const u = new URL(href, "http://x"); // dummy base
  if (!u.searchParams.get("page")) u.searchParams.set("page", "1");
  return u.pathname + (u.search || "");
}

function normalizeShopHref(lang, href) {
  const l = lang || "hr";
  const raw = String(href || "").trim();

  // ako je full url
  if (/^https?:\/\//i.test(raw)) return raw;

  // očekujemo "/shop?...". Ako netko stavi "shop?..." -> popravi
  const withSlash = raw.startsWith("/") ? raw : `/${raw}`;

  // dodaj page=1
  const withPage = ensurePage1(withSlash);

  // ako već počinje s "/hr/" ili "/en/" nemoj ponovo dodavat lang
  if (withPage.startsWith(`/${l}/`)) return withPage;

  // normalno: "/shop?..." -> "/{lang}/shop?..."
  return `/${l}${withPage}`;
}

export default function SportsGrid({ lang = "hr", dict }) {
  const t = dict?.sportsGrid || {};
  const items = Array.isArray(t.items) ? t.items : [];

  const fallbackItems = [
    {
      title: "Cricket",
      subtitle: "Professional Equipment",
      image: "/cricket.jpg",
      href: "/shop?sport=cricket",
    },
    {
      title: "Football",
      subtitle: "Match & Training Gear",
      image: "/football.jpg",
      href: "/shop?sport=football",
    },
    {
      title: "Netball",
      subtitle: "Elite Performance",
      image: "/netball.jpg",
      href: "/shop?sport=netball",
    },
    {
      title: "Basketball",
      subtitle: "Game Ready Apparel",
      image: "/basketball.jpg",
      href: "/shop?sport=basketball",
    },
  ];

  const list = items.length ? items : fallbackItems;

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {list.map((it, index) => {
          const href = normalizeShopHref(lang, it.href);

          return (
            <Link
              key={`${it.title}-${index}`}
              href={href}
              className="group relative h-70 md:h-85 overflow-hidden rounded-2xl shadow-lg"
            >
              <Image
                src={it.image}
                alt={it.title}
                fill
                priority={index < 2}
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              <div className="absolute inset-0 bg-black/40 transition-opacity duration-500 group-hover:bg-black/55" />

              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <h3 className="text-3xl font-semibold text-white tracking-wide">
                  {it.title}
                </h3>
                <p className="text-white/80 mt-1 text-sm uppercase tracking-wider">
                  {it.subtitle}
                </p>
                <div className="mt-4 h-0.5 w-12 bg-white transition-all duration-500 group-hover:w-20" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
