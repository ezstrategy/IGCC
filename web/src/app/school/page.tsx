import type { Metadata } from "next";
import Link from "next/link";
import { programmes } from "@/content/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/page/PageHero";
import { LinkList } from "@/components/page/LinkList";
import { CtaBand } from "@/components/page/CtaBand";

export const metadata: Metadata = {
  title: "School of Gemology",
  description: "Diamond grading, gemology and jewellery design courses at the IGCC School of Gemology, with practical laboratory training.",
};

export default function SchoolPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "School of Gemology" }]}
        eyebrow="IGCC School of Gemology"
        title="Gemology, taught next to a working laboratory."
        lead="Courses in diamond grading, gemology and jewellery design, with practical training, internships and career support."
        image={{ src: "/images/school-class.webp", alt: "Instructor explaining diamond proportions to a class", position: "center 20%" }}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/school/courses" arrow>
            View courses
          </ButtonLink>
          <ButtonLink href="/school/admissions" variant="secondary">
            Admissions
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-white pb-section">
        <div className="container-site">
          <h2 className="eyebrow text-navy-500">Programmes</h2>
          <div className="mt-5">
            <LinkList items={programmes.map((p) => ({ href: `/school/courses#${p.slug}`, title: p.name, summary: p.summary }))} />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ice-50 py-section">
        <div aria-hidden="true" className="glow-ice absolute -top-24 right-0 size-[28rem] opacity-60" />
        <div className="container-site relative grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <Photo src="/images/gemologist-microscope.webp" alt="Student gemologist at a microscope" ratio="4/3" position="50% center" className="rounded-3xl" />
          </Reveal>
          <div className="grid gap-4 lg:col-span-6">
            <Eyebrow>Next steps</Eyebrow>
            <Link href="/school/admissions" className="glass group rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-0.5">
              <h3 className="font-display text-2xl text-navy-950">Admissions</h3>
              <p className="mt-2 text-navy-800">How to apply, and how to ask about the next batch.</p>
            </Link>
            <Link href="/school/careers" className="glass group rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-0.5">
              <h3 className="font-display text-2xl text-navy-950">Internships and careers</h3>
              <p className="mt-2 text-navy-800">Placements in the laboratory and support moving into the trade.</p>
            </Link>
          </div>
        </div>
      </section>

      <div className="pt-section" />
      <CtaBand title="Ask about the next batch." href="/school/admissions#enquire" label="Admission enquiry" />
    </>
  );
}
