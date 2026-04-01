// src/app/(site)/[lang]/page.js
import Link from "next/link";
import FeaturedProducts from "@/_components/home/FeaturedProducts";
import HomeHero from "@/_components/home/HomeHero";
import HomeTrustBar from "@/_components/home/HomeTrustBar";
import HomeVideoHero from "@/_components/home/HomeVideoHero";
import CatalogGrid from "@/_components/home/CatalogGrid";
import SportsGrid from "@/_components/home/SportsGrid";
import HomeB2BCallout from "@/_components/home/HomeB2BCallout";
import HomeMenuGuide from "@/_components/home/HomeMenuGuide";
import { getDict } from "@/_lib/i18n/config";
export async function generateMetadata({ params }) {
  const { lang } = await params;

  const base =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

  const url = new URL(`/${lang}`, base);

  const title =
    lang === "hr"
      ? "Fundus Sport — Macron Official Store"
      : "Fundus Sport — Macron Official Store";

  const description =
    lang === "hr"
      ? "Službena Macron oprema za klubove i sportaše. B2B/B2C narudžbe, popusti i brza isporuka."
      : "Official Macron gear for clubs and athletes. B2B/B2C orders, discounts and fast delivery.";

  return {
    metadataBase: new URL(base),
    title,
    description,
    alternates: {
      canonical: url.pathname,
      languages: {
        hr: "/hr",
        en: "/en",
        // ba: "/ba" (kad aktiviraš)
      },
    },
    openGraph: {
      title,
      description,
      url: url.toString(),
      type: "website",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.jpg"],
    },
  };
}

function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default async function Page({ params }) {
  const { lang } = await params;
  const dict = await getDict(lang);
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

  const siteUrl = base.replace(/\/$/, "");
  const locale = lang === "hr" ? "hr-HR" : "en-US";

  // Placeholder: zamijeni s pravim podacima kad dobiješ od klijenta
  const orgName = "Fundus Sport";
  const orgLegalName = "Fundus Sport d.o.o."; // ako nema, ostavi isto kao orgName
  const phone = "+385000000000"; // placeholder
  const email = "info@example.com"; // placeholder

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: orgName,
    legalName: orgLegalName,
    url: siteUrl,
    logo: `${siteUrl}/macron-zagreb-logo.jpg`,
    image: `${siteUrl}/og-image.jpg`,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: phone,
        contactType: "customer support",
        email,
        availableLanguage: ["hr", "en"],
      },
    ],
    sameAs: [
      "https://www.facebook.com/", // placeholder
      "https://www.instagram.com/", // placeholder
      "https://www.youtube.com/", // placeholder
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: "Fundus Sport — Macron Official Store",
    inLanguage: locale,
    publisher: { "@id": `${siteUrl}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/${lang}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const catalogs = [
    {
      title: dict.catalogs.title1,
      subtitle: "Football • Lifestyle",
      tag: "PDF",
      image: "/football2026.jpg",
      href: "/Cat._Football_2026_No_Price_Eng_Fra.pdf",
    },
    {
      title: dict.catalogs.title2,
      subtitle: "Rugby • Lifestyle",
      tag: "PDF",
      image: "/rugby2026.jpg",
      href: "/Cat._Rugby_2026_No_Price_Eng_Fra.pdf",
    },
    {
      title: dict.catalogs.title3,
      subtitle: "Sports Catalog",
      tag: "PDF",
      image: "/sports2026.jpg",
      href: "/Cat._Sports_2026_No_Price_Eng_Fra.pdf",
    },
  ];

  return (
    <div className="min-h-screen">
      <JsonLd data={orgSchema} />
      <JsonLd data={websiteSchema} />

      <HomeVideoHero
        videoUrl="https://youtu.be/k9M4fixmqcg"
        logoSrc="/macron-zagreb-logo.jpg"
        slogan="WORK HARD. PLAY HARD."
      />
      <HomeHero lang={lang} dict={dict} />
      <HomeMenuGuide lang={lang} dict={dict} />
      <SportsGrid lang={lang} dict={dict} />

      <CatalogGrid
        title="Catalogs 2026"
        items={catalogs}
        lang={lang}
        dict={dict}
      />
      <HomeTrustBar lang={lang} dict={dict} />

      {/* Featured products (server) */}
      <section className="max-w-7xl mx-auto px-5 py-12">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              {dict?.homeFeatured?.eyebrow || "Featured"}
            </p>
            <h2 className="mt-2 text-2xl font-semibold">
              {" "}
              {dict?.homeFeatured?.title || "New & best sellers"}
            </h2>
          </div>

          <Link
            href={`/${lang}/shop`}
            className="text-xs font-semibold uppercase tracking-[0.18em] border border-black px-4 py-2 rounded hover:bg-black hover:text-white transition"
          >
            {dict?.homeFeatured?.cta || "Shop now"} →
          </Link>
        </div>

        <div className="mt-6">
          <FeaturedProducts lang={lang} dict={dict} />{" "}
        </div>
      </section>
      <HomeB2BCallout lang={lang} dict={dict} />
    </div>
  );
}
