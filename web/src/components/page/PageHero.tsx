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
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
  if (image) {
    return (
      <section className="on-dark relative isolate overflow-hidden bg-navy-950 text-white">
        <Photo src={image.src} alt={image.alt} position={image.position} ratio="auto" preload sizes="100vw" className="absolute! inset-0 -z-10" imgClassName="animate-kenburns opacity-85" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(7_31_54/0.95)_0%,rgb(7_31_54/0.78)_45%,rgb(7_31_54/0.2)_100%)]" />
        <div aria-hidden="true" className="glow-ice animate-float-glow absolute top-1/3 left-1/3 -z-10 size-96 opacity-30" />
        <div className="container-site flex min-h-[min(70svh,40rem)] flex-col justify-between pt-8 pb-14 md:pt-10 lg:pb-20">
          <Breadcrumbs items={crumbs} dark />
          <div className="mt-16 max-w-3xl">
            <div className="animate-rise" style={d(0)}>
              <Eyebrow tone="ice">{eyebrow}</Eyebrow>
            </div>
            <h1 className="mt-6 animate-rise font-display text-display-2" style={d(120)}>
              {title}
            </h1>
            {lead && (
              <p className="mt-6 max-w-xl animate-rise text-lead text-navy-200" style={d(260)}>
                {lead}
              </p>
            )}
            {children && (
              <div className="mt-8 animate-rise" style={d(380)}>
                {children}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="relative overflow-hidden bg-white">
      <div aria-hidden="true" className="glow-ice animate-float-glow absolute -top-24 right-[10%] size-80 opacity-40" />
      <div className="container-site relative pt-8 pb-14 md:pt-10 lg:pb-16">
        <div className="max-w-3xl">
          <Breadcrumbs items={crumbs} />
          <Eyebrow className="mt-10 animate-rise">{eyebrow}</Eyebrow>
          <h1 className="mt-6 animate-rise font-display text-display-2 text-navy-950" style={d(120)}>
            {title}
          </h1>
          {lead && (
            <p className="mt-6 max-w-xl animate-rise text-lead text-muted" style={d(240)}>
              {lead}
            </p>
          )}
          {children && (
            <div className="mt-8 animate-rise" style={d(340)}>
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
