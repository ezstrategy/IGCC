import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white" aria-labelledby="hero-title">
      <div className="container-site grid items-center gap-y-12 pt-12 pb-16 md:pt-16 lg:grid-cols-12 lg:gap-x-10 lg:pt-16 lg:pb-20">
        <div className="lg:col-span-7">
          <Eyebrow>Gemological laboratory · School of Gemology</Eyebrow>
          <h1 id="hero-title" className="mt-8 font-display text-display-1 font-normal text-navy-950">
            Every stone,
            <br />
            <em className="text-navy-700">examined</em> with care.
          </h1>
          <p className="mt-8 max-w-xl text-lead text-muted">
            IGCC certifies natural and laboratory-grown diamonds, gemstones and jewellery at its laboratories in
            Kozhikode (Calicut) and Thrissur, and teaches gemology through the IGCC School of Gemology.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/laboratory" size="lg" arrow>
              Laboratory services
            </ButtonLink>
            <ButtonLink href="/school" size="lg" variant="secondary">
              School of Gemology
            </ButtonLink>
          </div>
        </div>
        <div className="relative lg:col-span-5">
          <div aria-hidden="true" className="glow-ice absolute -top-10 -left-10 size-64 opacity-70" />
          <Photo
            src="/images/lab-dark.webp"
            alt="An IGCC laboratory with microscopes and grading screens, under the IGCC logo"
            ratio="4/3"
            preload
            position="center"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="rounded-3xl"
          />
          <div className="glass absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 sm:inset-x-6 sm:bottom-6">
            <div>
              <p className="eyebrow text-navy-600">Laboratories</p>
              <p className="mt-1.5 font-display text-lg whitespace-nowrap text-navy-950 sm:text-xl">Kozhikode · Thrissur</p>
            </div>
            <a
              href="#verify"
              className="shrink-0 rounded-full bg-navy-900 px-3.5 py-2 text-[0.8125rem] sm:px-4 sm:py-2.5 sm:text-sm font-medium text-white transition-colors hover:bg-navy-950"
            >
              Verify a report
            </a>
          </div>
        </div>
      </div>
      <div className="container-site">
        <div className="h-px bg-line" />
      </div>
    </section>
  );
}
