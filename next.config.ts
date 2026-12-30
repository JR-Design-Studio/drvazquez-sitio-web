import type { NextConfig } from "next";
import { ROUTES } from "./src/lib/i18n";
import { dataset, projectId } from "./src/lib/sanity/config";

/*
 * Pages live in src/app/[lang]/<spanish address>. Visitors see Spanish without
 * a prefix and English under /en with translated addresses.
 */
const pages = Object.entries(ROUTES).map(([es, en]) => ({
  es,
  en,
  enFolder: es === "/" ? "/en" : `/en${es}`,
}));
const translated = pages.filter((p) => p.en !== p.enFolder);

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The root layout is under [lang], so the 404 page needs its own document
  experimental: { globalNotFound: true },
  rewrites: async () => [
    ...pages.map((p) => ({ source: p.es, destination: `/es${p.es === "/" ? "" : p.es}` })),
    { source: "/blog/:slug", destination: "/es/blog/:slug" },
    ...translated.map((p) => ({ source: p.en, destination: p.enFolder })),
  ],
  // Folder addresses are not public: send them to the real ones
  redirects: async () => [
    { source: "/es", destination: "/", permanent: false },
    { source: "/es/:path+", destination: "/:path+", permanent: false },
    ...translated.map((p) => ({ source: p.enFolder, destination: p.en, permanent: false })),
  ],
  // Only the real domain may appear in search engines, not Vercel's test addresses
  headers: async () => [
    {
      source: "/:path*",
      missing: [{ type: "host", value: "(www\\.)?drvazquezplasticsurgery\\.com" }],
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    },
  ],
  images: {
    // Blog photos
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: `/images/${projectId}/${dataset}/**`,
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
