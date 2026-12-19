import type { Metadata } from "next";
import { branches } from "@/content/site";
import { BranchDetails } from "@/components/ui/BranchDetails";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { PageHero } from "@/components/page/PageHero";
import { EnquiryForm } from "@/components/page/EnquiryForm";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact and branches",
  description: "Contact IGCC in Kozhikode (Calicut) or Thrissur, Kerala.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Contact" }]} eyebrow="Contact and branches" title="Talk to IGCC." lead="Call or visit a branch, or send an enquiry and the branch you choose will reply." />
      <section className="bg-white pb-section">
        <div className="container-site grid gap-4 md:grid-cols-2">
          {branches.map((b) => (
            <article key={b.city} className="flex flex-col rounded-3xl bg-navy-50 p-7 md:p-9">
              <h2 className="font-display text-display-4 text-navy-950">
                {b.city}
                {b.alias && <span className="ml-2 text-lg text-navy-600">({b.alias})</span>}
              </h2>
              <BranchDetails branch={b} className="mt-4" />
              {b.phone && (
                <div className="mt-6">
                  <ButtonLink href={`tel:${b.phone.tel}`} arrow>
                    Call {b.city}
                  </ButtonLink>
                </div>
              )}
            </article>
          ))}
        </div>
        <div className="container-site mt-4">
          <Photo src="/images/branches-map.webp" alt="Map of India marking IGCC locations in Calicut, Thrissur and Mumbai" ratio="2/1" position="0% top" sizes="(min-width: 1376px) 1376px, 100vw" className="aspect-[4/3]! md:aspect-[2/1]!" />
          <p className="mt-3 text-sm text-muted">Mumbai is planned and not open yet.</p>
        </div>
      </section>
      <section id="enquire" className="scroll-mt-24 bg-ice-50 py-section">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-display-3 text-navy-950">Send an enquiry</h2>
            <p className="mt-4 text-muted">We reply from the branch you choose.</p>
          </div>
          <div className="lg:col-span-8">
            <EnquiryForm topic="General" topics={["Laboratory services", "Report verification", "School of Gemology", "Business", "Something else"]} solid />
          </div>
        </div>
      </section>
    </>
  );
}
