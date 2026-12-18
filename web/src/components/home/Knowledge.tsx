import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Pending } from "@/components/ui/Pending";
import { Reveal } from "@/components/ui/Reveal";

const topics = [
  { name: "Natural and laboratory-grown diamonds", href: "/knowledge?topic=lab-grown" },
  { name: "Reading a diamond report", href: "/knowledge?topic=reports" },
  { name: "Coloured gemstones", href: "/knowledge?topic=gemstones" },
  { name: "Buying and caring for jewellery", href: "/knowledge?topic=jewellery" },
];

export function Knowledge() {
  return (
    <section aria-labelledby="knowledge-title" className="bg-ice-50 py-section-sm">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Eyebrow index="07">Knowledge centre</Eyebrow>
          <h2 id="knowledge-title" className="mt-6 font-display text-display-3 text-navy-950">
            Plain guidance on diamonds, gemstones and jewellery.
          </h2>
          <div className="mt-8">
            <Pending>first articles, written or approved by IGCC gemologists</Pending>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
          <ul className="border-t border-navy-900">
            {topics.map((t) => (
              <li key={t.name} className="border-b border-navy-200">
                <Link href={t.href} className="group flex items-center justify-between gap-6 py-5 text-lg text-navy-950 transition-colors hover:text-navy-600">
                  {t.name}
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 10h13M11 5l5 5-5 5" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
