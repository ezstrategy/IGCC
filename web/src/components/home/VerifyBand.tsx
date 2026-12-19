import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { VerifyForm } from "./VerifyForm";

export function VerifyBand() {
  return (
    <section id="verify" aria-labelledby="verify-title" className="on-dark relative overflow-hidden bg-navy-950 py-section text-white">
      <div aria-hidden="true" className="glow-ice absolute top-1/3 -left-32 size-[28rem] opacity-25" />
      <div aria-hidden="true" className="glow-ice absolute -right-24 -bottom-40 size-[32rem] opacity-20" />
      <div className="container-site relative grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <Eyebrow tone="ice">Report verification</Eyebrow>
          <h2 id="verify-title" className="mt-6 font-display text-display-2">
            Check an IGCC report.
          </h2>
          <p className="mt-5 max-w-lg text-lead text-navy-300">
            Enter the number printed on your report to compare it with IGCC&apos;s records.
          </p>
          <div className="glass-dark mt-10 max-w-xl rounded-3xl p-5 sm:p-6">
            <VerifyForm />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="hidden lg:col-span-5 lg:col-start-8 lg:block">
          <Photo src="/images/diamond-lab.webp" alt="A round brilliant diamond on a glass dish in an IGCC laboratory" ratio="1/1" sizes="40vw" className="ring-1 ring-white/10" imgClassName="animate-kenburns" />
        </Reveal>
      </div>
    </section>
  );
}
