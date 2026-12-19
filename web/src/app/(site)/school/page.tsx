import type { Metadata } from "next";
import { programmes, ADMISSIONS_WHATSAPP } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/page/PageHero";
import { EnquiryForm } from "@/components/page/EnquiryForm";
import { CourseList } from "@/components/page/CourseList";

export const metadata: Metadata = {
  alternates: { canonical: "/school" },
  title: "School of Gemology",
  description: "The Professional Diamond Grading Course at IGCC Calicut: 2 months, ₹30,000, next batch 11 January 2027. Jewellery design coming soon.",
};

const steps = [
  { title: "Enquire", text: "Message us on WhatsApp or send the form below." },
  { title: "Register", text: "Register with your details, a photo and ID." },
  { title: "Pay the admission fee", text: "Pay ₹5,000 by UPI or at the office. It is part of the course fee." },
  { title: "Join the batch", text: "Start classes and pay the balance as agreed with the office." },
];

export default function SchoolPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "School of Gemology" }]}
        eyebrow="IGCC School of Gemology"
        title="Learn gemology next to a working laboratory."
        lead="A two-month diamond grading course taught in a working certification lab, with real stones and instruments. Jewellery design is coming soon."
        image={{ src: "/images/school-lab.webp", alt: "Gemologists at microscopes and grading screens in an IGCC laboratory", position: "30% center" }}
      >
        <ButtonLink href="#enquire" variant="inverse" arrow>
          Admission enquiry
        </ButtonLink>
      </PageHero>

      <section className="bg-white py-section">
        <div className="container-site">
          <h2 className="font-display text-display-3 text-navy-950">Courses</h2>
          <div className="mt-8">
            <CourseList fallback={programmes} />
          </div>
        </div>
      </section>

      <section className="bg-ice-50 py-section">
        <div className="container-site">
          <h2 className="font-display text-display-3 text-navy-950">How to join</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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

      <section id="enquire" className="scroll-mt-24 bg-white py-section">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-display-3 text-navy-950">Admission enquiry</h2>
            <p className="mt-4 text-muted">Tell us which course interests you. The branch you choose will reply.</p>
            <p className="mt-4 text-muted">
              Or message us on WhatsApp at{" "}
              <a href={ADMISSIONS_WHATSAPP.href} className="font-medium text-navy-900 underline underline-offset-4">
                {ADMISSIONS_WHATSAPP.display}
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-8">
            <EnquiryForm type="ADMISSION" topic="Admission" topics={programmes.map((p) => p.name)} solid />
          </div>
        </div>
      </section>
    </>
  );
}
