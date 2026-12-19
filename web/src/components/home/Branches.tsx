import { branches } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { BranchDetails } from "@/components/ui/BranchDetails";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";

export function Branches() {
  return (
    <section aria-labelledby="branches-title" className="relative overflow-hidden bg-ice-50 py-section">
      <div aria-hidden="true" className="glow-ice absolute -top-24 right-0 size-[30rem] opacity-60" />
      <div aria-hidden="true" className="glow-ice absolute bottom-0 -left-24 size-[24rem] opacity-50" />
      <div className="container-site relative">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Branches</Eyebrow>
            <h2 id="branches-title" className="mt-6 font-display text-display-2 text-navy-950">
              Kozhikode and Thrissur.
            </h2>
          </div>
          <ButtonLink href="/contact" variant="secondary" arrow>
            Contact a branch
          </ButtonLink>
        </Reveal>
        <Reveal className="mt-12">
          <Photo src="/images/branches-map.webp" alt="Map of India marking IGCC locations in Calicut, Thrissur and Mumbai" ratio="2/1" position="0% top" sizes="(min-width: 1376px) 1376px, 100vw" className="aspect-[4/3]! rounded-3xl md:aspect-[2/1]!" />
          <p className="mt-3 text-sm text-muted">Mumbai is planned and not open yet.</p>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {branches.map((b, i) => (
            <Reveal key={b.city} delay={i * 0.06}>
              <div className="glass h-full rounded-3xl p-7 md:p-9">
                <h3 className="font-display text-display-4 text-navy-950">
                  {b.city}
                  {b.alias && <span className="ml-2 text-lg text-navy-600">({b.alias})</span>}
                </h3>
                <p className="mt-1 text-muted">{b.state}</p>
                <BranchDetails branch={b} className="mt-4" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
