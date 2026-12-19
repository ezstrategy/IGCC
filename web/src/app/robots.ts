import type { MetadataRoute } from "next";
import { ALLOW_INDEXING, SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // Staging and review builds tell every crawler to stay out.
  if (!ALLOW_INDEXING) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Admin, the internal design reference, and per-report verification results
      // (/verify?report=..., /certificate/...) should never appear in search results.
      disallow: ["/admin", "/design-system", "/verify?", "/certificate/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
