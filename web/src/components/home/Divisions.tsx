import { TextLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

const divisions = [
  {
    eyebrow: "IGCC Laboratory",
    title: "Certification for the trade and the people it serves.",
    text: "Diamonds, laboratory-grown diamonds, coloured gemstones and finished jewellery, examined and documented in a numbered report that can be verified.",
    href: "/laboratory",
    link: "Explore the laboratory",
    image: { src: "/images/gemologist-tweezers.webp", alt: "Gemologist examining a diamond held in tweezers", position: "15% center" },
  },
  {
    eyebrow: "IGCC School of Gemology",
    title: "Gemology, taught next to a working laboratory.",
    text: "A two-month Professional Diamond Grading Course with real stones and instruments. Next batch starts 11 January 2027 in Calicut.",
    href: "/school",
    link: "Explore the school",
    image: { src: "/images/school-lab.webp", alt: "Gemologists at microscopes and grading screens in an IGCC laboratory", position: "30% center" },
  },
];

/** The two divisions of IGCC as tall photo panels, text over the image. */
export function Divisions() {
  return (
    <section aria-label="IGCC divisions" className="bg-white">
      <div className="grid lg:grid-cols-2">
        {divisions.map((d, i) => (
          <Reveal key={d.href} delay={i * 0.1} className="on-dark zoom-on-hover relative isolate flex min-h-[34rem] flex-col justify-end overflow-hidden bg-navy-950 text-white lg:min-h-[44rem]">
            <Photo src={d.image.src} alt={d.image.alt} ratio="auto" position={d.image.position} sizes="(min-width: 1024px) 50vw, 100vw" className="absolute! inset-0 -z-10" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(7_31_54/0.95)_0%,rgb(7_31_54/0.6)_45%,rgb(7_31_54/0.05)_100%)]" />
            <div className="p-8 md:p-12 lg:p-14">
              <Eyebrow tone="ice">{d.eyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-xl font-display text-display-3">{d.title}</h2>
              <p className="mt-5 max-w-lg leading-relaxed text-navy-200">{d.text}</p>
              <div className="mt-8">
                <TextLink href={d.href} tone="light">
                  {d.link}
                </TextLink>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
