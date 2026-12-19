import type { Metadata } from "next";
import { programmes } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/page/PageHero";
import { EnquiryForm } from "@/components/page/EnquiryForm";
import { CourseList } from "@/components/page/CourseList";

export const metadata: Metadata = {
  title: "School of Gemology",
  description: "Diamond grading, gemology and jewellery design courses at the IGCC School of Gemology, with practical laboratory training.",
};

const steps = [
  { title: "Choose a course", text: "Pick a programme below, or ask us to help you decide." },
  { title: "Send an enquiry", text: "Use the form, or call your nearest branch." },
  { title: "Join a batch", text: "We confirm the batch, the fee and what to bring." },
];

export default function SchoolPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "School of Gemology" }]}
        eyebrow="IGCC School of Gemology"
        title="Learn gemology next to a working laboratory."
        lead="Courses in diamond grading, gemology and jewellery design, with practical training, internships and career support."
        image={{ src: "/images/school-class.webp", alt: "Instructor explaining diamond proportions to a class", position: "center 20%" }}
      >
        <ButtonLink href="#enquire" arrow>
          Admission enquiry
        </ButtonLink>
      </PageHero>

      <section className="bg-white pb-section">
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
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-3xl bg-white p-7">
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
          </div>
          <div className="lg:col-span-8">
            <EnquiryForm type="ADMISSION" topic="Admission" topics={programmes.map((p) => p.name)} solid />
          </div>
        </div>
      </section>
    </>
  );
}
