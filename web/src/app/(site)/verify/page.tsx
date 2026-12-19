import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Breadcrumbs } from "@/components/page/PageHero";
import { FacetDiagram } from "@/components/home/FacetDiagram";
import { VerifyForm } from "@/components/home/VerifyForm";
import { REPORT_NUMBER_EXAMPLE } from "@/content/site";

export const metadata: Metadata = {
  title: "Verify a report",
  description: "Check an IGCC report number against IGCC's records.",
};

export default function VerifyPage() {
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-navy-950 text-white">
        <div aria-hidden="true" className="glow-ice absolute top-1/4 -left-32 size-[28rem] opacity-25" />
        <div aria-hidden="true" className="glow-ice absolute -right-24 -bottom-32 size-[30rem] opacity-20" />
        <div className="container-site relative grid items-center gap-12 pt-8 pb-section md:pt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Breadcrumbs items={[{ label: "Verify a report" }]} dark />
            <Eyebrow tone="ice" className="mt-10">
              Report verification
            </Eyebrow>
            <h1 className="mt-6 font-display text-display-2">Check an IGCC report.</h1>
            <p className="mt-6 max-w-lg text-lead text-navy-300">
              Enter the number printed on your report to compare it with IGCC&apos;s records.
            </p>
            <div className="glass-dark mt-10 max-w-xl rounded-3xl p-5 sm:p-6">
              <VerifyForm autoCheck />
            </div>
          </div>
          <div className="hidden lg:col-span-5 lg:block">
            <FacetDiagram className="w-full text-ice-300" />
          </div>
        </div>
      </section>
      <section className="bg-white py-section-sm">
        <div className="container-site grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl bg-navy-50 p-7">
            <h2 className="font-display text-2xl text-navy-950">Where to find the number</h2>
            <p className="mt-2 leading-relaxed text-navy-800">The report number is printed on your IGCC report, and the QR code on the report links to it. Type it exactly as shown.</p>
            <p className="mt-4 font-mono text-lg text-navy-950">{REPORT_NUMBER_EXAMPLE}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              IGCC, then the branch (CLT Calicut, TSR Thrissur), the report type (J jewellery, D diamond, G gemstone), the year and a serial number.
            </p>
          </div>
          <div className="rounded-3xl bg-navy-50 p-7">
            <h2 className="font-display text-2xl text-navy-950">If it does not match</h2>
            <p className="mt-2 leading-relaxed text-navy-800">
              Call the <Link href="/contact" className="font-medium text-navy-900 underline underline-offset-4">Kozhikode or Thrissur branch</Link> before relying on the report.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
