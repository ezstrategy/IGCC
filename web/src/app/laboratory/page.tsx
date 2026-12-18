import type { Metadata } from "next";
import { services } from "@/content/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Pending } from "@/components/ui/Pending";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/page/PageHero";
import { LinkList } from "@/components/page/LinkList";
import { CtaBand } from "@/components/page/CtaBand";

export const metadata: Metadata = {
  title: "Laboratory",
  description: "Diamond, laboratory-grown diamond, gemstone and jewellery certification and trade services at IGCC in Kozhikode and Thrissur.",
};

const steps = [
  { title: "Bring or send your stones", text: "Hand in diamonds, gemstones or jewellery at the Kozhikode or Thrissur branch." },
  { title: "Examination", text: "IGCC gemologists examine each item and record what they observe." },
  { title: "Your report", text: "You receive a numbered report that anyone can check against IGCC's records." },
];

export default function LaboratoryPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Laboratory" }]}
        eyebrow="IGCC Laboratory"
        title="Certification for diamonds, gemstones and jewellery."
        lead="IGCC examines natural and laboratory-grown diamonds, coloured gemstones and finished jewellery, and supports the trade with screening, sorting and inscription."
        image={{ src: "/images/diamond-lab.webp", alt: "A round brilliant diamond on a glass dish in an IGCC laboratory" }}
      >
        <ButtonLink href="/verify" variant="secondary" arrow>
          Verify a report
        </ButtonLink>
      </PageHero>

      <section className="bg-white pb-section">
        <div className="container-site grid gap-16">
          <Reveal>
            <h2 className="eyebrow text-navy-500">Certification and reports</h2>
            <div className="mt-5">
              <LinkList items={services.certification.map((s) => ({ href: `/laboratory/${s.slug}`, title: s.name, summary: s.summary }))} />
            </div>
          </Reveal>
          <Reveal>
            <h2 className="eyebrow text-navy-500">Trade services</h2>
            <div className="mt-5">
              <LinkList items={services.trade.map((s) => ({ href: `/laboratory/${s.slug}`, title: s.name, summary: s.summary }))} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ice-50 py-section">
        <div aria-hidden="true" className="glow-ice absolute -top-20 left-1/3 size-[28rem] opacity-50" />
        <div className="container-site relative">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-6 font-display text-display-3 text-navy-950">From the counter to a verifiable report.</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="glass rounded-3xl p-7">
                <span className="font-mono text-sm text-navy-500">0{i + 1}</span>
                <h3 className="mt-4 font-display text-2xl text-navy-950">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-navy-800">{s.text}</p>
              </li>
            ))}
          </ol>
          <Pending className="mt-8">submission requirements, turnaround times and fees</Pending>
        </div>
      </section>

      <div className="pt-section" />
      <CtaBand title="Have stones to certify?" text="Talk to the Kozhikode or Thrissur laboratory about your items." href="/contact" label="Contact a branch" secondary={{ href: "/business", label: "Trade services" }} />
    </>
  );
}
