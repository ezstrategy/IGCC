import Link from "next/link";
import { services } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

function ServiceList({ title, items, offset }: { title: string; items: readonly { slug: string; name: string; summary: string }[]; offset: number }) {
  return (
    <div>
      <h3 className="eyebrow text-navy-500">{title}</h3>
      <ul className="mt-6 border-t border-navy-900">
        {items.map((s, i) => (
          <li key={s.slug} className="border-b border-line">
            <Link
              href={`/laboratory/${s.slug}`}
              className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 py-6 transition-colors hover:bg-navy-50 md:grid-cols-[3rem_1fr_1fr_auto] md:gap-x-8 md:px-2"
            >
              <span className="font-mono text-sm text-navy-400">{String(offset + i + 1).padStart(2, "0")}</span>
              <span className="font-display text-[1.375rem] leading-snug text-navy-950 md:text-2xl">{s.name}</span>
              <span className="col-start-2 mt-2 text-[0.9375rem] leading-relaxed text-muted md:col-start-3 md:mt-0">{s.summary}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="col-start-3 row-start-1 size-5 self-center text-navy-900 transition-transform duration-300 group-hover:translate-x-1 md:col-start-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M3 10h13M11 5l5 5-5 5" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Services() {
  return (
    <section aria-labelledby="services-title" className="bg-white pt-section pb-section-sm">
      <div className="container-site">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow index="01">Laboratory services</Eyebrow>
            <h2 id="services-title" className="mt-6 font-display text-display-2 text-navy-950">
              What the laboratory does.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lead text-muted">
              Reports for individual stones and finished jewellery, and services for manufacturers, traders and
              retailers who handle diamonds in volume.
            </p>
          </div>
        </Reveal>
        <div className="mt-16 grid gap-16">
          <Reveal>
            <ServiceList title="Certification and reports" items={services.certification} offset={0} />
          </Reveal>
          <Reveal>
            <ServiceList title="Trade services" items={services.trade} offset={services.certification.length} />
          </Reveal>
        </div>
        <div className="mt-12">
          <ButtonLink href="/laboratory" variant="secondary" arrow>
            All laboratory services
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
