import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  output: "standalone",
  async redirects() {
    // Pages merged when the site was simplified (2026-12-19).
    return [
      { source: "/laboratory/:slug", destination: "/laboratory#:slug", permanent: true },
      { source: "/school/:path+", destination: "/school", permanent: true },
      { source: "/branches", destination: "/contact", permanent: true },
      // Old www.igcc.in (Laravel) addresses. Confirm the full list, including the
      // exact URL printed in report QR codes, before cutover (deploy/CUTOVER.md).
      { source: "/certificate", destination: "/verify", permanent: true },
      // QR codes on printed reports open igcc.in/certificate/{report number}. Keep them working.
      { source: "/certificate/:number", destination: "/verify?report=:number", permanent: false },
      { source: "/login", destination: "https://admin.igcc.in/", permanent: false },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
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
