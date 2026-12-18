import type { Metadata } from "next";
import { branches } from "@/content/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { BranchDetails } from "@/components/ui/BranchDetails";
import { PageHero } from "@/components/page/PageHero";
import { EnquiryForm } from "@/components/page/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact IGCC in Kozhikode (Calicut) or Thrissur.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Contact" }]} eyebrow="Contact" title="Talk to IGCC." lead="Call a branch, or send an enquiry and the branch you choose will reply." />
      <section className="relative overflow-hidden bg-ice-50 py-section">
        <div aria-hidden="true" className="glow-ice absolute -top-24 -left-10 size-[28rem] opacity-60" />
        <div className="container-site relative grid gap-10 lg:grid-cols-12">
          <div className="grid content-start gap-4 lg:col-span-4">
            <Eyebrow>Branches</Eyebrow>
            {branches.map((b) => (
              <div key={b.city} className="glass rounded-3xl p-7">
                <h2 className="font-display text-2xl text-navy-950">
                  {b.city}
                  {b.alias && <span className="ml-2 text-base text-navy-500">({b.alias})</span>}
                </h2>
                <BranchDetails branch={b} className="mt-4" />
              </div>
            ))}
          </div>
          <div className="lg:col-span-8">
            <EnquiryForm topic="General" topics={["Laboratory services", "Report verification", "School of Gemology", "Business", "Something else"]} />
          </div>
        </div>
      </section>
    </>
  );
}
