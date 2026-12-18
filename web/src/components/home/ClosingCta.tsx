import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function ClosingCta() {
  return (
    <section aria-labelledby="closing-title" className="on-dark bg-navy-900 py-section-sm text-white">
      <Reveal className="container-site flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="closing-title" className="max-w-3xl font-display text-display-2">
          Talk to IGCC about a stone, a course or a partnership.
        </h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" variant="inverse" size="lg" arrow>
            Contact us
          </ButtonLink>
          <ButtonLink href="/school/admissions" variant="inverse-outline" size="lg">
            Admission enquiry
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
