// next.config.js

const ENABLE_WOO_PROXY = process.env.ENABLE_WOO_PROXY === "true";

// Možeš koristiti bilo koju od ovih (da ne moraš mijenjati env odmah):
// - WOO_ORIGIN (kako si napisao)
// - WOO_BASE_URL (kako ti je trenutno u env)
// - WOO_STORE_URL (tvoj test WP)
const RAW_WOO_ORIGIN =
  process.env.WOO_ORIGIN ||
  process.env.WOO_BASE_URL ||
  process.env.WOO_STORE_URL;

function safeParseUrl(value) {
  try {
    if (!value) return null;
    return new URL(value);
  } catch {
    return null;
  }
}

const WOO_URL = safeParseUrl(RAW_WOO_ORIGIN);

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // YouTube thumbs
      {
        protocol: "https",
        hostname: "markol31.sg-host.com",
        pathname: "/wp-content/uploads/**",
      },
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/**" },
      { protocol: "https", hostname: "img.youtube.com", pathname: "/**" },
      {
        protocol: "https",
        hostname: "mbmiydoeopzjisvdmvmq.supabase.co",
        pathname: "/storage/v1/object/**",
      },

      // Woo/WordPress origin (ako postoji)
      ...(WOO_URL
        ? [
            {
              protocol: WOO_URL.protocol.replace(":", ""),
              hostname: WOO_URL.hostname,
              pathname: "/**",
            },
          ]
        : []),
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
        ],
      },
    ];
  },

  async rewrites() {
    // Ako proxy nije uključen ili nemamo dobar origin → ništa
    if (!ENABLE_WOO_PROXY || !WOO_URL) return [];

    const ORIGIN = WOO_URL.origin;

    return [
      // WPML/Polylang prefixed
      {
        source: "/:lang/checkout/:path*",
        destination: `${ORIGIN}/:lang/checkout/:path*`,
      },
      {
        source: "/:lang/my-account/:path*",
        destination: `${ORIGIN}/:lang/my-account/:path*`,
      },

      // non-prefixed fallback
      {
        source: "/checkout/:path*",
        destination: `${ORIGIN}/checkout/:path*`,
      },
      {
        source: "/my-account/:path*",
        destination: `${ORIGIN}/my-account/:path*`,
      },

      // WP assets / api (opcionalno, ali zgodno)
      {
        source: "/wp-content/:path*",
        destination: `${ORIGIN}/wp-content/:path*`,
      },
      {
        source: "/wp-includes/:path*",
        destination: `${ORIGIN}/wp-includes/:path*`,
      },
      {
        source: "/wp-json/:path*",
        destination: `${ORIGIN}/wp-json/:path*`,
      },
    ];
  },
  // production hygiene
  poweredByHeader: false,
  reactStrictMode: true,
};

module.exports = nextConfig;
