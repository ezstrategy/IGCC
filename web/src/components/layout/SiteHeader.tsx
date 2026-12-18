"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { mainNav, type NavGroup } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/components/ui/cn";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className={cn("size-3 transition-transform duration-200", open && "rotate-180")}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M3 4.5l3 3 3-3" />
    </svg>
  );
}

function UtilityBar() {
  return (
    <div className="on-dark hidden bg-navy-950 text-navy-300 md:block">
      <div className="container-site flex h-9 items-center justify-between text-[0.8125rem]">
        <p className="tracking-[0.02em]">
          Laboratories in Kozhikode (Calicut) and Thrissur, Kerala
        </p>
        <ul className="flex items-center gap-7">
          <li>
            <Link href="/verify" className="transition-colors hover:text-white">
              Verify a report
            </Link>
          </li>
          <li>
            <Link href="/school/admissions" className="transition-colors hover:text-white">
              Admissions
            </Link>
          </li>
          <li>
            <Link href="/branches" className="transition-colors hover:text-white">
              Branches
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

function MegaPanel({ group, id, onNavigate }: { group: NavGroup; id: string; onNavigate: () => void }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      id={id}
      initial={reduce ? false : { opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
      className="absolute inset-x-0 top-full pt-3"
    >
      <div className="container-site">
      <div className="glass grid grid-cols-12 gap-10 rounded-3xl bg-white/80! p-10">
        <div className="col-span-3">
          <p className="font-display text-display-4 text-navy-950">{group.label}</p>
          <Link
            href={group.href}
            onClick={onNavigate}
            className="mt-5 inline-flex text-sm font-medium text-navy-900 underline decoration-navy-900/30 underline-offset-4 hover:decoration-navy-900"
          >
            Overview
          </Link>
        </div>
        <div className="col-span-6 grid grid-cols-2 gap-10">
          {group.columns?.map((col) => (
            <div key={col.heading}>
              <p className="eyebrow text-navy-500">{col.heading}</p>
              <ul className="mt-5 space-y-3.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={onNavigate} className="text-[0.9375rem] text-navy-950 transition-colors hover:text-navy-600">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {group.feature && (
          <Link
            href={group.feature.href}
            onClick={onNavigate}
            className="on-dark group col-span-3 flex flex-col justify-between rounded-2xl bg-navy-900 p-7 text-white transition-colors hover:bg-navy-950"
          >
            <span className="eyebrow text-ice-400">Featured</span>
            <span>
              <span className="block font-display text-2xl">{group.feature.label}</span>
              <span className="mt-2 block text-sm leading-relaxed text-navy-300">{group.feature.description}</span>
            </span>
          </Link>
        )}
      </div>
      </div>
    </motion.div>
  );
}

function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const reduce = useReducedMotion();
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-nav"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-x-0 top-(--header-h) bottom-0 z-40 overflow-y-auto bg-white/88 backdrop-blur-2xl lg:hidden"
        >
          <nav aria-label="Main" className="container-site pt-4 pb-12">
            <ul className="divide-y divide-line border-b border-line">
              {mainNav.map((g) => {
                const isOpen = expanded === g.label;
                return (
                  <li key={g.label}>
                    {g.columns ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setExpanded(isOpen ? null : g.label)}
                          className="flex w-full items-center justify-between py-5 text-left font-display text-2xl text-navy-950"
                        >
                          {g.label}
                          <Chevron open={isOpen} />
                        </button>
                        {isOpen && (
                          <div className="space-y-6 pb-6">
                            {g.columns.map((col) => (
                              <div key={col.heading}>
                                <p className="eyebrow text-navy-500">{col.heading}</p>
                                <ul className="mt-3 space-y-3">
                                  {col.links.map((l) => (
                                    <li key={l.href}>
                                      <Link href={l.href} onClick={onClose} className="text-base text-navy-950">
                                        {l.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                            <Link href={g.href} onClick={onClose} className="inline-block text-sm font-medium text-navy-900 underline underline-offset-4">
                              {g.label} overview
                            </Link>
                          </div>
                        )}
                      </>
                    ) : (
                      <Link href={g.href} onClick={onClose} className="block py-5 font-display text-2xl text-navy-950">
                        {g.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 grid gap-3">
              <ButtonLink href="/verify" size="lg" arrow onClick={onClose}>
                Verify a report
              </ButtonLink>
              <ButtonLink href="/school/admissions" size="lg" variant="secondary" onClick={onClose}>
                Admission enquiry
              </ButtonLink>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const baseId = useId();

  const close = useCallback(() => setOpenMenu(null), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const scheduleClose = () => {
    closeTimer.current = setTimeout(close, 120);
  };
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] bg-navy-900 px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <UtilityBar />
      <header
        className={cn(
          "sticky top-0 z-50 border-b border-transparent bg-white/72 backdrop-blur-xl backdrop-saturate-150 transition-[box-shadow,border-color,background-color] duration-300",
          (scrolled || openMenu) && "border-line/70 bg-white/65 shadow-[0_12px_32px_-24px_rgb(7_31_54/0.35)]",
        )}
        onMouseLeave={scheduleClose}
        onMouseEnter={cancelClose}
      >
        <div className="container-site flex h-(--header-h) items-center justify-between gap-8">
          <Link href="/" aria-label="IGCC home" className="shrink-0" onClick={() => setMobileOpen(false)}>
            <Logo height={42} preload fluid className="w-[168px] sm:w-[216px]" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-2">
              {mainNav.map((g) => {
                const panelId = `${baseId}-${g.label}`;
                const isOpen = openMenu === g.label;
                return (
                  <li key={g.label} onMouseEnter={() => g.columns && setOpenMenu(g.label)}>
                    {g.columns ? (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenMenu(isOpen ? null : g.label)}
                        className={cn(
                          "flex h-11 items-center gap-1.5 px-3 text-[0.9375rem] transition-colors",
                          isOpen ? "text-navy-900" : "text-navy-950 hover:text-navy-600",
                        )}
                      >
                        {g.label}
                        <Chevron open={isOpen} />
                      </button>
                    ) : (
                      <Link
                        href={g.href}
                        onMouseEnter={close}
                        className="flex h-11 items-center px-3 text-[0.9375rem] text-navy-950 transition-colors hover:text-navy-600"
                      >
                        {g.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ButtonLink href="/verify">Verify a report</ButtonLink>
            </div>
            <button
              type="button"
              className="-mr-2 flex size-11 items-center justify-center text-navy-950 lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 8h18M3 16h18" />}
              </svg>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mainNav
            .filter((g) => g.columns && openMenu === g.label)
            .map((g) => (
              <MegaPanel key={g.label} group={g} id={`${baseId}-${g.label}`} onNavigate={close} />
            ))}
        </AnimatePresence>
      </header>
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
