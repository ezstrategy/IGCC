import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { FacetDiagram } from "./FacetDiagram";
import { VerifyForm } from "./VerifyForm";

const notes = [
  { title: "Where to find the number", body: "The report number is printed on your IGCC report." },
  { title: "What you will see", body: "The details IGCC recorded for that report, so you can compare them with the stone in front of you." },
  { title: "If nothing matches", body: "Check the number again, then contact the IGCC branch that issued the report." },
];

export function VerifyBand() {
  return (
    <section id="verify" aria-labelledby="verify-title" className="on-dark bg-navy-950 py-section text-white">
      <div className="container-site grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <Eyebrow tone="ice" index="03">
            Report verification
          </Eyebrow>
          <h2 id="verify-title" className="mt-6 font-display text-display-2">
            Check an IGCC report.
          </h2>
          <p className="mt-6 max-w-lg text-lead text-navy-300">
            Enter the report number to compare a report with IGCC&apos;s own records.
          </p>
          <VerifyForm className="mt-12 max-w-xl" />
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
          <FacetDiagram className="mb-10 hidden w-full max-w-md text-ice-300 lg:block" />
          <dl className="divide-y divide-white/10 border-y border-white/10">
            {notes.map((n) => (
              <div key={n.title} className="py-7">
                <dt className="font-display text-xl text-white">{n.title}</dt>
                <dd className="mt-2 leading-relaxed text-navy-300">{n.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
