export default async function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

  // rute koje moraju imati proizvode
  const routes = [
    "/en/club-shop",
    "/en/teamwear",
    "/en/essentials",
    "/hr/club-shop",
    "/hr/teamwear",
    "/hr/essentials",
  ];

  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.8,
  }));
}
