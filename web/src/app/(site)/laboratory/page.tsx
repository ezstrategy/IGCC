import type { Metadata } from "next";
import { services, reportTypes } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/page/PageHero";
import { ServiceGrid } from "@/components/page/ServiceGrid";
import { CtaBand } from "@/components/page/CtaBand";

export const metadata: Metadata = {
  alternates: { canonical: "/laboratory" },
  title: "Laboratory",
  description: "Diamond, laboratory-grown diamond, gemstone and jewellery certification and trade services at IGCC in Kozhikode and Thrissur.",
};

const steps = [
  { title: "Bring your stones", text: "Hand in diamonds, gemstones or jewellery at the Kozhikode or Thrissur branch." },
  { title: "Examination", text: "IGCC gemologists examine each item and record what they observe." },
  { title: "Your report", text: "You receive a numbered report that anyone can check online." },
];

export default function LaboratoryPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Laboratory" }]}
        eyebrow="IGCC Laboratory"
        title="Certification for diamonds, gemstones and jewellery."
        lead="Natural and laboratory-grown diamonds, coloured gemstones and finished jewellery, examined and documented in a numbered report."
        image={{ src: "/images/diamond-lab-wide.webp", alt: "A round brilliant diamond on a glass dish in an IGCC laboratory", position: "60% center" }}
      >
        <ButtonLink href="/verify" variant="inverse-outline" arrow>
          Verify a report
        </ButtonLink>
      </PageHero>

      <section className="bg-white py-section">
        <div className="container-site">
          <h2 className="font-display text-display-3 text-navy-950">Certification</h2>
          <div className="mt-8">
            <ServiceGrid items={services.certification} />
          </div>
          <h2 className="mt-16 font-display text-display-3 text-navy-950">Reports we issue</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {reportTypes.map((r) => (
              <li key={r.code} className="lift rounded-3xl bg-navy-50 p-7">
                <h3 className="font-display text-2xl text-navy-950">{r.name}</h3>
                <p className="mt-2 leading-relaxed text-navy-800">{r.text}</p>
              </li>
            ))}
          </ul>
          <h2 className="mt-16 font-display text-display-3 text-navy-950">Trade services</h2>
          <div className="mt-8">
            <ServiceGrid items={services.trade} />
          </div>
        </div>
      </section>

      <section className="bg-ice-50 py-section">
        <div className="container-site">
          <h2 className="font-display text-display-3 text-navy-950">How it works</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="lift rounded-3xl bg-white p-7">
                <span className="flex size-9 items-center justify-center rounded-full bg-navy-900 text-sm font-medium text-white">{i + 1}</span>
                <h3 className="mt-5 font-display text-2xl text-navy-950">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-navy-800">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="pt-section" />
      <CtaBand title="Have stones to certify?" text="Call or visit the Kozhikode or Thrissur branch." href="/contact" label="Contact a branch" />
    </>
  );
}
