import type { Metadata } from "next";
import { programmes } from "@/content/site";
import { Pending } from "@/components/ui/Pending";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/page/PageHero";
import { CtaBand } from "@/components/page/CtaBand";

export const metadata: Metadata = {
  title: "Courses",
  description: "Courses at the IGCC School of Gemology: diamond grading, gemology, laboratory training and jewellery design.",
};

export default function CoursesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "School of Gemology", href: "/school" }, { label: "Courses" }]}
        eyebrow="Courses"
        title="What you can study."
        lead="Each programme combines theory with time at the bench."
      >
        <Pending>course durations, batch dates, fees, eligibility and certificates awarded</Pending>
      </PageHero>
      <section className="bg-white pb-section">
        <div className="container-site grid gap-4 md:grid-cols-2">
          {programmes.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.05} className="h-full">
              <article id={p.slug} className="h-full scroll-mt-28 rounded-3xl border border-line bg-white p-7 md:p-9">
                <span className="font-mono text-sm text-navy-500">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-4 font-display text-display-4 text-navy-950">{p.name}</h2>
                <p className="mt-3 text-muted">{p.summary}</p>
                <ul className="mt-6 space-y-2.5">
                  {p.learn.map((l) => (
                    <li key={l} className="flex gap-3 text-navy-900">
                      <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-navy-900" />
                      {l}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="Ready to apply?" text="Tell us which course interests you and we will get back to you." href="/school/admissions#enquire" label="Admission enquiry" />
    </>
  );
}
