import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { FacetDiagram } from "./FacetDiagram";
import { VerifyForm } from "./VerifyForm";

export function VerifyBand() {
  return (
    <section id="verify" aria-labelledby="verify-title" className="on-dark bg-navy-950 py-section text-white">
      <div className="container-site grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <Eyebrow tone="ice">Report verification</Eyebrow>
          <h2 id="verify-title" className="mt-6 font-display text-display-2">
            Check an IGCC report.
          </h2>
          <p className="mt-5 max-w-lg text-lead text-navy-300">
            Enter the number printed on your report to compare it with IGCC&apos;s records.
          </p>
          <VerifyForm className="mt-10 max-w-xl" />
        </Reveal>
        <Reveal delay={0.1} className="hidden lg:col-span-5 lg:col-start-8 lg:block">
          <FacetDiagram className="w-full text-ice-300" />
        </Reveal>
      </div>
    </section>
  );
}
