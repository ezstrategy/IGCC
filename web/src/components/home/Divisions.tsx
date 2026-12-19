import { TextLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

/** The two equal divisions of IGCC, side by side. */
export function Divisions() {
  return (
    <section aria-label="IGCC divisions" className="bg-white py-section-sm">
      <div className="container-site grid gap-6 lg:grid-cols-2">
        <Reveal className="on-dark flex flex-col overflow-hidden rounded-3xl bg-navy-900 text-white">
          <div className="relative">
            <Photo src="/images/gemologist-tweezers.webp" alt="Gemologist examining a diamond held in tweezers" ratio="16/10" position="center 40%" className="rounded-none" />
            <span className="glass-navy absolute top-5 left-5 rounded-full px-4 py-2 eyebrow text-white">IGCC Laboratory</span>
          </div>
          <div className="flex flex-1 flex-col p-8 md:p-12">
            <h2 className="font-display text-display-3">Certification for the trade and the people it serves.</h2>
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
        <Reveal delay={0.08} className="flex flex-col overflow-hidden rounded-3xl bg-ice-100 text-navy-950">
          <div className="relative">
            <Photo src="/images/school-class.webp" alt="Instructor explaining diamond proportions to a class" ratio="16/10" position="center 20%" className="rounded-none" />
            <span className="glass absolute top-5 left-5 rounded-full px-4 py-2 eyebrow text-navy-900">IGCC School of Gemology</span>
          </div>
          <div className="flex flex-1 flex-col p-8 md:p-12">
            <h2 className="font-display text-display-3">Gemology, taught next to a working laboratory.</h2>
            <p className="mt-5 max-w-lg leading-relaxed text-navy-800">
              A two-month Professional Diamond Grading Course in a working certification lab. Next batch starts 11 January
              2027 in Calicut.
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
