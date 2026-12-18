import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

export function Business() {
  return (
    <section aria-labelledby="business-title" className="on-dark bg-ink py-section text-white">
      <div className="container-site grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Eyebrow tone="ice">For business</Eyebrow>
          <h2 id="business-title" className="mt-6 font-display text-display-2">
            A laboratory partner for the jewellery trade.
          </h2>
          <p className="mt-5 max-w-md text-lead text-navy-300">
            Certification, screening, sorting and inscription for manufacturers, retailers and diamond traders.
          </p>
          <div className="mt-8">
            <ButtonLink href="/business#enquire" variant="inverse" size="lg" arrow>
              Start a business enquiry
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="relative lg:col-span-7">
          <Photo
            src="/images/diamond-parcels.webp"
            alt="Sorting a parcel of small diamonds on a navy tray, with tweezers and a scale"
            ratio="16/10"
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="rounded-3xl"
          />
          <ul className="glass-navy absolute inset-x-4 bottom-4 hidden flex-wrap gap-x-6 gap-y-2 rounded-2xl px-5 py-4 text-sm text-white sm:inset-x-6 sm:bottom-6 sm:flex">
            {["Certification", "Screening", "Sorting", "Inscription"].map((s) => (
              <li key={s} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-ice-400" />
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
