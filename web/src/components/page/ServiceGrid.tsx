import type { Service } from "@/content/site";

/** Simple grid of service cards: name and one line. */
export function ServiceGrid({ items }: { items: readonly Pick<Service, "slug" | "name" | "summary">[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s) => (
        <li key={s.slug} id={s.slug} className="scroll-mt-28 rounded-3xl bg-navy-50 p-6 md:p-7">
          <h3 className="font-display text-2xl text-navy-950">{s.name}</h3>
          <p className="mt-2 leading-relaxed text-navy-800">{s.summary}</p>
        </li>
      ))}
    </ul>
  );
}
