import type { Metadata } from "next";
import { branches } from "@/content/site";
import { BranchDetails } from "@/components/ui/BranchDetails";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/page/PageHero";
import { Photo } from "@/components/ui/Photo";

export const metadata: Metadata = {
  title: "Branches",
  description: "IGCC branches in Kozhikode (Calicut) and Thrissur, Kerala.",
};

export default function BranchesPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Branches" }]} eyebrow="Branches" title="Kozhikode and Thrissur." lead="Both branches offer laboratory services and School of Gemology admissions." />
      <section className="bg-white pb-section-sm">
        <div className="container-site">
          <figure>
            <Photo src="/images/branches-map.webp" alt="Map of India marking IGCC locations in Calicut, Thrissur and Mumbai" ratio="2/1" position="0% top" sizes="(min-width: 1376px) 1376px, 100vw" className="aspect-[4/3]! rounded-3xl md:aspect-[2/1]!" />
            <figcaption className="mt-3 text-sm text-muted">Mumbai is planned and not open yet. Today IGCC works from Kozhikode and Thrissur.</figcaption>
          </figure>
        </div>
      </section>
      <section className="relative overflow-hidden bg-ice-50 py-section">
        <div aria-hidden="true" className="glow-ice absolute -top-24 right-0 size-[30rem] opacity-60" />
        <div aria-hidden="true" className="glow-ice absolute bottom-0 -left-24 size-[24rem] opacity-50" />
        <div className="container-site relative grid gap-4 md:grid-cols-2">
          {branches.map((b) => (
            <article key={b.city} className="glass flex flex-col rounded-3xl p-7 md:p-10">
              <h2 className="font-display text-display-3 text-navy-950">
                {b.city}
                {b.alias && <span className="ml-2 text-xl text-navy-500">({b.alias})</span>}
              </h2>
              <p className="mt-1 text-muted">{b.state}</p>
              <BranchDetails branch={b} className="mt-6" />
              {b.phone && (
                <div className="mt-8">
                  <ButtonLink href={`tel:${b.phone.tel}`} arrow>
                    Call {b.city}
                  </ButtonLink>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
