import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";

/** Closing call to action: a frosted panel on deep navy. */
export function CtaBand({ title, text, href, label, secondary }: { title: string; text?: ReactNode; href: string; label: string; secondary?: { href: string; label: string } }) {
  return (
    <section className="bg-white pb-section">
      <div className="container-site">
        <div className="on-dark relative overflow-hidden rounded-3xl bg-navy-950 px-6 py-12 text-white sm:px-12 md:py-16">
          <div aria-hidden="true" className="glow-ice absolute -top-20 -right-10 size-96 opacity-25" />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-display-3">{title}</h2>
              {text && <p className="mt-4 text-navy-300">{text}</p>}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={href} variant="inverse" size="lg" arrow>
                {label}
              </ButtonLink>
              {secondary && (
                <ButtonLink href={secondary.href} variant="inverse-outline" size="lg">
                  {secondary.label}
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
