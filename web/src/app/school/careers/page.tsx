import type { Metadata } from "next";
import { Pending } from "@/components/ui/Pending";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/page/PageHero";
import { CtaBand } from "@/components/page/CtaBand";

export const metadata: Metadata = {
  title: "Internships and careers",
  description: "Internships in the IGCC laboratory and career support for School of Gemology students.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "School of Gemology", href: "/school" }, { label: "Internships and careers" }]}
        eyebrow="Internships and careers"
        title="From the classroom into the trade."
        lead="Students can work alongside IGCC gemologists, and get support moving into laboratory and jewellery-trade roles."
        image={{ src: "/images/lab-team.webp", alt: "Gemologists at work in an IGCC laboratory", position: "100% center" }}
      />
      <section className="bg-white pb-section">
        <div className="container-site grid gap-4 md:grid-cols-2">
          <Reveal className="rounded-3xl bg-navy-50 p-7 md:p-10">
            <h2 className="font-display text-display-4 text-navy-950">Internships</h2>
            <p className="mt-4 leading-relaxed text-navy-800">Working placements inside IGCC&apos;s laboratory, with hands-on work on real stones.</p>
            <Pending className="mt-6">who can apply, length of placement and how places are offered</Pending>
          </Reveal>
          <Reveal delay={0.05} className="rounded-3xl bg-navy-50 p-7 md:p-10">
            <h2 className="font-display text-display-4 text-navy-950">Career and placement assistance</h2>
            <p className="mt-4 leading-relaxed text-navy-800">Guidance on roles in laboratories, grading, sorting and the jewellery trade.</p>
            <Pending className="mt-6">what support is offered</Pending>
          </Reveal>
        </div>
      </section>
      <CtaBand title="Start with a course." href="/school/courses" label="View courses" secondary={{ href: "/school/admissions#enquire", label: "Admission enquiry" }} />
    </>
  );
}
