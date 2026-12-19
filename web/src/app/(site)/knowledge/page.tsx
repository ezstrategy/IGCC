import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/content/site";
import { Photo } from "@/components/ui/Photo";
import { Pending } from "@/components/ui/Pending";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge" },
  title: "Knowledge centre",
  description: "Plain guides to diamonds, gemstones and jewellery from IGCC.",
};

export default function KnowledgePage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Knowledge" }]} eyebrow="Knowledge centre" title="Plain guides to diamonds and gemstones." lead="Short reads for buyers, students and the trade.">
        <Pending>review of these drafts, and further articles</Pending>
      </PageHero>
      <section className="bg-white pb-section">
        <div className="container-site grid gap-6 md:grid-cols-3">
          {articles.map((a) => (
            <Link key={a.slug} href={`/knowledge/${a.slug}`} className="group zoom-on-hover">
              <Photo src={a.image.src} alt={a.image.alt} ratio="4/3" sizes="(min-width: 768px) 33vw, 100vw" />
              <h2 className="mt-5 font-display text-2xl text-navy-950 transition-colors group-hover:text-navy-600">{a.title}</h2>
              <p className="mt-2 text-muted">{a.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
