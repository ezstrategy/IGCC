import Link from "next/link";
import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/components/ui/cn";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, dark }: { items: Crumb[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 text-sm", dark ? "text-navy-300" : "text-muted")}>
        {[{ label: "Home", href: "/" }, ...items].map((c, i, all) => (
          <li key={c.label} className="flex items-center gap-2">
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className={cn("transition-colors", dark ? "hover:text-white" : "hover:text-navy-900")}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? "text-white" : "text-navy-950"}>
                {c.label}
              </span>
            )}
            {i < all.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Opening block for every inner page: breadcrumbs, eyebrow, title, lead and an optional photo. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  image,
  children,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  image?: { src: string; alt: string; position?: string };
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div aria-hidden="true" className="glow-ice absolute -top-24 right-[10%] size-80 opacity-40" />
      <div className={cn("container-site relative grid items-center gap-10 pt-8 pb-14 md:pt-10 lg:pb-16", image && "lg:grid-cols-12")}>
        <div className={image ? "lg:col-span-7" : "max-w-3xl"}>
          <Breadcrumbs items={crumbs} />
          <Eyebrow className="mt-10">{eyebrow}</Eyebrow>
          <h1 className="mt-6 font-display text-display-2 text-navy-950">{title}</h1>
          {lead && <p className="mt-6 max-w-xl text-lead text-muted">{lead}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {image && (
          <div className="lg:col-span-5">
            <Photo src={image.src} alt={image.alt} position={image.position} ratio="16/10" preload className="rounded-3xl lg:aspect-[4/3]!" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
        )}
      </div>
    </section>
  );
}
