import { programmes } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Pending } from "@/components/ui/Pending";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

export function School() {
  return (
    <section aria-labelledby="school-title" className="bg-white py-section">
      <div className="container-site grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <Eyebrow>IGCC School of Gemology</Eyebrow>
          <h2 id="school-title" className="mt-6 font-display text-display-2 text-navy-950">
            Learn to grade where grading happens.
          </h2>
          <ul className="mt-8 grid gap-x-8 border-t border-navy-900 sm:grid-cols-2">
            {programmes.map((p) => (
              <li key={p.name} className="border-b border-line py-3.5 text-[1.0625rem] text-navy-950">
                {p.name}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/school/courses" size="lg" arrow>
              View courses
            </ButtonLink>
            <ButtonLink href="/school/admissions" size="lg" variant="secondary">
              Admission enquiry
            </ButtonLink>
          </div>
          <div className="mt-6">
            <Pending>course durations, batch dates, fees and eligibility</Pending>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
          <Photo src="/images/gemologist-microscope.webp" alt="Practical training at the gemological microscope" ratio="4/3" sizes="(min-width: 1024px) 40vw, 100vw" position="50% center" />
        </Reveal>
      </div>
    </section>
  );
}
