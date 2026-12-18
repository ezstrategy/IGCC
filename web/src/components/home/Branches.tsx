import { branches } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { Pending } from "@/components/ui/Pending";
import { Reveal } from "@/components/ui/Reveal";

export function Branches() {
  return (
    <section aria-labelledby="branches-title" className="bg-white py-section">
      <div className="container-site">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow index="06">Branches</Eyebrow>
            <h2 id="branches-title" className="mt-6 font-display text-display-2 text-navy-950">
              Kozhikode, Thrissur, Mumbai.
            </h2>
          </div>
          <ButtonLink href="/contact" variant="secondary" arrow>
            Contact a branch
          </ButtonLink>
        </Reveal>
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
          {branches.map((b, i) => (
            <Reveal key={b.city} delay={i * 0.06}>
              <MediaSlot ratio="4/3" brief={`${b.city} branch exterior or reception`} />
              <div className="mt-6 border-t border-navy-900 pt-6">
                <h3 className="font-display text-display-4 text-navy-950">
                  {b.city}
                  {"alias" in b && <span className="ml-2 text-lg text-navy-500">({b.alias})</span>}
                </h3>
                <p className="mt-1 text-muted">{b.state}</p>
                <div className="mt-4">
                  <Pending>{b.pending}</Pending>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
