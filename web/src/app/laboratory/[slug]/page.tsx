import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allServices, services } from "@/content/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Pending } from "@/components/ui/Pending";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/page/PageHero";
import { LinkList } from "@/components/page/LinkList";
import { CtaBand } from "@/components/page/CtaBand";

export function generateStaticParams() {
  return allServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/laboratory/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = allServices.find((x) => x.slug === slug);
  return s ? { title: s.name, description: s.summary } : {};
}

export default async function ServicePage({ params }: PageProps<"/laboratory/[slug]">) {
  const { slug } = await params;
  const service = allServices.find((x) => x.slug === slug);
  if (!service) notFound();
  const isTrade = services.trade.some((x) => x.slug === slug);
  const related = (isTrade ? services.trade : services.certification).filter((x) => x.slug !== slug);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Laboratory", href: "/laboratory" }, { label: service.name }]}
        eyebrow={isTrade ? "Trade services" : "Certification and reports"}
        title={service.name}
        lead={service.intro}
        image={service.image}
      />

      <section className="bg-white pb-section">
        <div className="container-site grid gap-6 lg:grid-cols-12">
          <Reveal className="rounded-3xl bg-navy-50 p-7 md:p-10 lg:col-span-7">
            <Eyebrow>What it covers</Eyebrow>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {service.covers.map((c) => (
                <li key={c} className="flex items-center gap-4 py-4 text-[1.0625rem] text-navy-950">
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-navy-900" />
                  {c}
                </li>
              ))}
            </ul>
            <Pending className="mt-6">confirm these items against IGCC&apos;s report format</Pending>
          </Reveal>
          <Reveal delay={0.06} className="on-dark relative overflow-hidden rounded-3xl bg-navy-950 p-7 text-white md:p-10 lg:col-span-5">
            <div aria-hidden="true" className="glow-ice absolute -right-16 -bottom-16 size-72 opacity-25" />
            <div className="relative">
              <Eyebrow tone="ice">Who it is for</Eyebrow>
              <p className="mt-8 font-display text-2xl leading-snug">{service.audience}</p>
              <Pending tone="dark" className="mt-8">
                turnaround time, fees and a sample report
              </Pending>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white pb-section">
        <div className="container-site">
          <h2 className="eyebrow text-navy-500">Related services</h2>
          <div className="mt-5">
            <LinkList items={related.map((s) => ({ href: `/laboratory/${s.slug}`, title: s.name, summary: s.summary }))} />
          </div>
        </div>
      </section>

      <CtaBand title={`Ask about ${service.name.toLowerCase()}.`} text="Call or visit the Kozhikode or Thrissur branch." href="/contact" label="Contact a branch" secondary={{ href: "/verify", label: "Verify a report" }} />
    </>
  );
}
