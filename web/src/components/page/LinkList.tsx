import Link from "next/link";

/** Editorial list of links with a summary line, used for services, courses and articles. */
export function LinkList({ items }: { items: { href: string; title: string; summary?: string }[] }) {
  return (
    <ul className="border-t border-navy-900">
      {items.map((it) => (
        <li key={it.href} className="border-b border-line">
          <Link href={it.href} className="group grid gap-1 py-5 md:grid-cols-[1fr_1.2fr_auto] md:items-center md:gap-8">
            <span className="font-display text-xl text-navy-950 transition-colors group-hover:text-navy-600 md:text-[1.375rem]">{it.title}</span>
            {it.summary && <span className="text-[0.9375rem] leading-relaxed text-muted">{it.summary}</span>}
            <svg aria-hidden="true" viewBox="0 0 20 20" className="hidden size-5 text-navy-900 transition-transform duration-300 group-hover:translate-x-1 md:block" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 10h13M11 5l5 5-5 5" />
            </svg>
          </Link>
        </li>
      ))}
    </ul>
  );
}
