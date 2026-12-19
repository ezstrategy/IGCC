import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** Full-bleed opening: the IGCC laboratory, slowly drifting, with the headline rising in. */
export function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy-950 text-white" aria-labelledby="hero-title">
      <Photo
        src="/images/lab-hero.webp"
        alt="An IGCC laboratory bench with a microscope and diamond grading screens"
        ratio="auto"
        preload
        sizes="100vw"
        position="70% center"
        className="absolute! inset-0 -z-10"
        imgClassName="animate-kenburns opacity-80"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(7_31_54/0.96)_0%,rgb(7_31_54/0.82)_42%,rgb(7_31_54/0.25)_100%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-[linear-gradient(0deg,rgb(7_31_54/0.9),transparent)]" />
      <div aria-hidden="true" className="glow-ice animate-float-glow absolute top-1/4 left-[38%] -z-10 size-[26rem] opacity-40" />

      <div className="container-site flex min-h-[min(88svh,52rem)] flex-col justify-end pt-28 pb-14 md:pb-20">
        <div className="max-w-3xl">
          <div className="animate-rise" style={d(0)}>
            <Eyebrow tone="ice">Gemological laboratory · School of Gemology</Eyebrow>
          </div>
          <h1 id="hero-title" className="mt-8 font-display text-display-1 font-normal">
            <span className="block animate-rise" style={d(120)}>
              Every stone,
            </span>
            <span className="block animate-rise" style={d(240)}>
              <em className="text-ice-300">examined</em> with care.
            </span>
          </h1>
          <p className="mt-8 max-w-xl animate-rise text-lead text-navy-200" style={d(380)}>
            IGCC certifies natural and laboratory-grown diamonds, gemstones and jewellery at its laboratories in
            Kozhikode (Calicut) and Thrissur, and teaches gemology through the IGCC School of Gemology.
          </p>
          <div className="mt-10 flex animate-rise flex-col gap-3 sm:flex-row sm:flex-wrap" style={d(500)}>
            <ButtonLink href="/laboratory" size="lg" variant="inverse" arrow>
              Laboratory services
            </ButtonLink>
            <ButtonLink href="/school" size="lg" variant="inverse-outline">
              School of Gemology
            </ButtonLink>
          </div>
        </div>
        <div className="mt-14 grid animate-rise gap-3 sm:grid-cols-3" style={d(650)}>
          {[
            ["Laboratories", "Kozhikode · Thrissur"],
            ["Next course batch", "11 January 2027, Calicut"],
            ["Reports", "Verify online by number"],
          ].map(([k, v]) => (
            <div key={k} className="glass-dark sheen rounded-2xl px-5 py-4">
              <p className="eyebrow text-ice-300">{k}</p>
              <p className="mt-2 font-display text-xl">{v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
