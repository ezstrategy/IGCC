"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/components/ui/cn";

/** Simple header: logo, six flat links and a Verify button. One full-screen list on phones. */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <a href="#main" className="sr-only z-[60] bg-navy-900 px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <header
        className={cn(
          "sticky top-0 z-50 border-b border-transparent bg-white/80 backdrop-blur-xl backdrop-saturate-150 transition-[box-shadow,border-color] duration-300",
          (scrolled || open) && "border-line/70 shadow-[0_12px_32px_-24px_rgb(7_31_54/0.35)]",
        )}
      >
        <div className="container-site flex h-(--header-h) items-center justify-between gap-6">
          <Link href="/" aria-label="IGCC home" className="shrink-0" onClick={() => setOpen(false)}>
            <Logo height={42} preload fluid className="w-[168px] sm:w-[200px]" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={cn(
                      "flex h-11 items-center rounded-full px-4 text-[0.9375rem] transition-colors",
                      isActive(l.href) ? "bg-navy-50 text-navy-900" : "text-navy-950 hover:text-navy-600",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <ButtonLink href="/verify">Verify a report</ButtonLink>
            </div>
            <button
              type="button"
              className="-mr-2 flex size-11 items-center justify-center text-navy-950 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 8h18M3 16h18" />}
              </svg>
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div id="mobile-nav" className="fixed inset-x-0 top-(--header-h) bottom-0 z-40 overflow-y-auto bg-white lg:hidden">
          <nav aria-label="Main" className="container-site pt-2 pb-12">
            <ul className="divide-y divide-line border-b border-line">
              {[{ label: "Home", href: "/" }, ...mainNav].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className="flex items-center justify-between py-5 font-display text-2xl text-navy-950"
                  >
                    {l.label}
                    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 10h13M11 5l5 5-5 5" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}
