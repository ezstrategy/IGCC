import Link from "next/link";
import { services } from "@/content/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

function ServiceColumn({ title, items }: { title: string; items: readonly { slug: string; name: string }[] }) {
  return (
    <div>
      <h3 className="eyebrow text-navy-500">{title}</h3>
      <ul className="mt-5 border-t border-navy-900">
        {items.map((s) => (
          <li key={s.slug} className="border-b border-line">
            <Link
              href={`/laboratory/${s.slug}`}
              className="group flex items-center justify-between gap-6 py-4 font-display text-xl text-navy-950 transition-colors hover:text-navy-600 md:text-[1.375rem]"
            >
              {s.name}
              <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 10h13M11 5l5 5-5 5" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const stones = [
  { src: "/images/loupe-diamond.webp", alt: "A round brilliant diamond seen through a 10x loupe" },
  { src: "/images/blue-sapphire.webp", alt: "A cushion-cut blue sapphire" },
  { src: "/images/pink-diamond.webp", alt: "A pink pear-shaped diamond held in tweezers" },
];

export function Services() {
  return (
    <section aria-labelledby="services-title" className="bg-white py-section">
      <div className="container-site">
        <Reveal className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Laboratory services</Eyebrow>
            <h2 id="services-title" className="mt-6 font-display text-display-2 text-navy-950">
              What the laboratory does.
            </h2>
          </div>
          <ul className="hidden grid-cols-3 gap-3 lg:col-span-6 lg:grid" aria-label="Diamonds and gemstones">
            {stones.map((s) => (
              <li key={s.src}>
                <Photo src={s.src} alt={s.alt} ratio="1/1" sizes="16vw" />
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="mt-12 grid gap-12 md:grid-cols-2 md:gap-10">
          <ServiceColumn title="Certification and reports" items={services.certification} />
          <ServiceColumn title="Trade services" items={services.trade} />
        </Reveal>
      </div>
    </section>
  );
}
