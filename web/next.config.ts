import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // Pages merged when the site was simplified (2026-12-19).
    return [
      { source: "/laboratory/:slug", destination: "/laboratory#:slug", permanent: true },
      { source: "/school/:path*", destination: "/school", permanent: true },
      { source: "/branches", destination: "/contact", permanent: true },
    ];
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
