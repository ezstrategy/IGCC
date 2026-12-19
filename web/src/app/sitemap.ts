import type { MetadataRoute } from "next";
import { articles } from "@/content/site";
import { PUBLIC_PATHS, SITE_URL } from "@/lib/seo";

const priority: Record<string, number> = { "/": 1, "/verify": 0.9, "/laboratory": 0.9, "/school": 0.9, "/contact": 0.8 };

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PUBLIC_PATHS.map((p) => ({
      url: `${SITE_URL}${p === "/" ? "" : p}`,
      changeFrequency: "monthly" as const,
      priority: priority[p] ?? (p === "/privacy" || p === "/terms" ? 0.2 : 0.6),
    })),
    ...articles.map((a) => ({ url: `${SITE_URL}/knowledge/${a.slug}`, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
