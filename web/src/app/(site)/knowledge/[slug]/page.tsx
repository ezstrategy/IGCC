import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/content/site";
import { Photo } from "@/components/ui/Photo";
import { Pending } from "@/components/ui/Pending";
import { Breadcrumbs } from "@/components/page/PageHero";
import { CtaBand } from "@/components/page/CtaBand";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/knowledge/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return a ? { title: a.title, description: a.summary, alternates: { canonical: `/knowledge/${a.slug}` }, openGraph: { type: "article", title: a.title, description: a.summary } } : {};
}

export default async function ArticlePage({ params }: PageProps<"/knowledge/[slug]">) {
  const { slug } = await params;
  const article = articles.find((x) => x.slug === slug);
  if (!article) notFound();
  const others = articles.filter((x) => x.slug !== slug);
  return (
    <>
      <article className="bg-white pt-8 pb-section md:pt-10">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Knowledge", href: "/knowledge" }, { label: article.title }]} />
          <div className="mx-auto mt-10 max-w-3xl">
            <h1 className="font-display text-display-2 text-navy-950">{article.title}</h1>
            <p className="mt-5 text-lead text-muted">{article.summary}</p>
            <Pending className="mt-5">review of this draft</Pending>
          </div>
          <Photo src={article.image.src} alt={article.image.alt} ratio="21/9" preload className="mx-auto mt-10 max-w-5xl" sizes="(min-width: 1024px) 64rem, 100vw" />
          <div className="mx-auto mt-12 max-w-2xl space-y-8">
            {article.body.map((b, i) => (
              <section key={i}>
                {b.heading && <h2 className="font-display text-display-4 text-navy-950">{b.heading}</h2>}
                <p className={b.heading ? "mt-3 text-[1.0625rem] leading-relaxed text-navy-900" : "text-lead text-navy-900"}>{b.text}</p>
              </section>
            ))}
          </div>
          <div className="mx-auto mt-16 max-w-2xl border-t border-line pt-8">
            <p className="eyebrow text-navy-600">More to read</p>
            <ul className="mt-4 space-y-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/knowledge/${o.slug}`} className="font-display text-xl text-navy-950 underline decoration-navy-900/20 underline-offset-4 hover:decoration-navy-900">
                    {o.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
      <CtaBand title="Want it checked properly?" text="Have a diamond or gemstone examined by IGCC." href="/laboratory" label="Laboratory services" />
    </>
  );
}
