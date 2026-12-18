import type { Metadata } from "next";
import { programmes } from "@/content/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Pending } from "@/components/ui/Pending";
import { PageHero } from "@/components/page/PageHero";
import { EnquiryForm } from "@/components/page/EnquiryForm";

export const metadata: Metadata = {
  title: "Admissions",
  description: "How to apply to the IGCC School of Gemology.",
};

const steps = [
  { title: "Choose a course", text: "Pick the programme that suits you, or ask us to help you decide." },
  { title: "Send an enquiry", text: "Use the form below or call your nearest branch." },
  { title: "Join a batch", text: "We confirm the batch, the fee and what to bring on the first day." },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "School of Gemology", href: "/school" }, { label: "Admissions" }]}
        eyebrow="Admissions"
        title="Joining the School of Gemology."
        lead="Admissions are handled by the Kozhikode and Thrissur branches."
      />
      <section className="bg-white pb-section">
        <div className="container-site">
          <ol className="grid gap-4 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-3xl bg-navy-50 p-7">
                <span className="font-mono text-sm text-navy-500">0{i + 1}</span>
                <h2 className="mt-4 font-display text-2xl text-navy-950">{s.title}</h2>
                <p className="mt-3 leading-relaxed text-navy-800">{s.text}</p>
              </li>
            ))}
          </ol>
          <Pending className="mt-6">eligibility, documents needed, fees and payment options</Pending>
        </div>
      </section>
      <section id="enquire" className="relative scroll-mt-24 overflow-hidden bg-ice-50 py-section">
        <div aria-hidden="true" className="glow-ice absolute -top-24 -left-10 size-[28rem] opacity-60" />
        <div className="container-site relative grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Admission enquiry</Eyebrow>
            <h2 className="mt-6 font-display text-display-3 text-navy-950">Ask about a course.</h2>
          </div>
          <div className="lg:col-span-8">
            <EnquiryForm topic="Admission" topics={programmes.map((p) => p.name)} />
          </div>
        </div>
      </section>
    </>
  );
}
