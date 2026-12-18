import { programmes } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { Pending } from "@/components/ui/Pending";
import { Reveal } from "@/components/ui/Reveal";

export function School() {
  return (
    <section aria-labelledby="school-title" className="bg-white py-section">
      <div className="container-site grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
            <Eyebrow index="04">IGCC School of Gemology</Eyebrow>
            <h2 id="school-title" className="mt-6 font-display text-display-2 text-navy-950">
              Learn to grade where grading happens.
            </h2>
            <p className="mt-6 text-lead text-muted">
              Professional courses for people entering the gem and jewellery trade, and for those already in it.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/school/courses" size="lg" arrow>
                View courses
              </ButtonLink>
              <ButtonLink href="/school/admissions" size="lg" variant="secondary">
                Admission enquiry
              </ButtonLink>
            </div>
            <div className="mt-12 hidden lg:block">
              <Photo src="/images/gemologist-microscope.webp" alt="Practical training at the gemological microscope" ratio="3/2" sizes="40vw" position="62% center" />
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ul className="border-t border-navy-900">
            {programmes.map((p, i) => (
              <Reveal as="li" key={p.name} delay={i * 0.04} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-line py-7">
                <span className="font-mono text-sm text-navy-400">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-2xl text-navy-950">{p.name}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{p.summary}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <div className="mt-8">
            <Pending>course list, durations, batch dates, fees, eligibility, certification awarded and which branches teach each course</Pending>
          </div>
        </div>
      </div>
    </section>
  );
}
