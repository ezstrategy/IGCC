import { TextLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

/** The two equal divisions of IGCC, side by side. */
export function Divisions() {
  return (
    <section aria-label="IGCC divisions" className="bg-white py-section-sm">
      <div className="container-site grid gap-6 lg:grid-cols-2">
        <Reveal className="on-dark flex flex-col bg-navy-900 text-white">
          <Photo src="/images/gemologist-tweezers.webp" alt="Gemologist examining a diamond held in tweezers" ratio="16/10" position="center 40%" />
          <div className="flex flex-1 flex-col p-8 md:p-12">
            <p className="eyebrow text-ice-400">IGCC Laboratory</p>
            <h2 className="mt-5 font-display text-display-3">Certification for the trade and the people it serves.</h2>
            <p className="mt-5 max-w-lg leading-relaxed text-navy-200">
              Diamonds, laboratory-grown diamonds, coloured gemstones and finished jewellery, examined and documented
              in a numbered report that can be verified.
            </p>
            <div className="mt-auto pt-10">
              <TextLink href="/laboratory" tone="light">
                Explore the laboratory
              </TextLink>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="flex flex-col bg-ice-100 text-navy-950">
          <Photo src="/images/school-class.webp" alt="Instructor explaining diamond proportions to a class" ratio="16/10" position="center 20%" />
          <div className="flex flex-1 flex-col p-8 md:p-12">
            <p className="eyebrow text-navy-700">IGCC School of Gemology</p>
            <h2 className="mt-5 font-display text-display-3">Gemology, taught next to a working laboratory.</h2>
            <p className="mt-5 max-w-lg leading-relaxed text-navy-800">
              Courses in diamond grading, gemology and jewellery design, with practical training, internships and
              career support.
            </p>
            <div className="mt-auto pt-10">
              <TextLink href="/school">Explore the school</TextLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
