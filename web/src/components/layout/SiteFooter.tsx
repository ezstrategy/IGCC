import { cacheLife } from "next/cache";
import Link from "next/link";
import { branches, footerNav, GSTIN_KERALA } from "@/content/site";
import { BranchDetails } from "@/components/ui/BranchDetails";
import { Logo } from "@/components/ui/Logo";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();
  return (
    <footer className="on-dark bg-navy-950 text-navy-300">
      <div className="container-site pt-20 pb-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="white" height={44} />
            <p className="mt-8 max-w-sm text-[0.9375rem] leading-relaxed">
              Gemological laboratory and School of Gemology, with branches in Kozhikode (Calicut) and Thrissur, Kerala.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            {footerNav.map((col) => (
              <div key={col.heading}>
                <p className="eyebrow text-white">{col.heading}</p>
                <ul className="mt-6 space-y-3 text-[0.9375rem]">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {branches.map((b) => (
            <div key={b.city}>
              <p className="font-display text-xl text-white">{b.city}</p>
              <p className="mt-1 text-sm">{b.state}</p>
              <BranchDetails branch={b} tone="dark" className="mt-3" />
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-[0.8125rem] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} International Gemological Certification Centre
            <span className="mt-1 block sm:mt-0 sm:ml-4 sm:inline">GSTIN (Kerala) {GSTIN_KERALA}</span>
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="hover:text-white">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
