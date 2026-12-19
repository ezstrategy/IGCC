/** Shared SEO settings. Indexing is off unless NEXT_PUBLIC_ALLOW_INDEXING="true" (production only). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.igcc.in").replace(/\/$/, "");
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

/** Public pages listed in the sitemap. Keep in step with app/(site). */
export const PUBLIC_PATHS = ["/", "/laboratory", "/school", "/business", "/verify", "/knowledge", "/about", "/contact", "/privacy", "/terms"] as const;
