import type { Metadata } from "next";
import { LIVE_SITE_URL } from "@/content/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Pending } from "@/components/ui/Pending";
import { Breadcrumbs } from "@/components/page/PageHero";
import { FacetDiagram } from "@/components/home/FacetDiagram";
import { VerifyForm } from "@/components/home/VerifyForm";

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
              <VerifyForm />
            </div>
          </div>
          <div className="hidden lg:col-span-5 lg:block">
            <FacetDiagram className="w-full text-ice-300" />
          </div>
        </div>
      </section>
      <section className="bg-white py-section">
        <div className="container-site grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-navy-50 p-7">
            <h2 className="font-display text-2xl text-navy-950">Where to find the number</h2>
            <p className="mt-3 leading-relaxed text-navy-800">The report number is printed on your IGCC report.</p>
            <Pending className="mt-5">a picture of a report showing where the number is</Pending>
          </div>
          <div className="rounded-3xl bg-navy-50 p-7">
            <h2 className="font-display text-2xl text-navy-950">What you will see</h2>
            <p className="mt-3 leading-relaxed text-navy-800">A match shows the details IGCC recorded for that report, so you can compare them with your copy.</p>
            <Pending className="mt-5">which report details are shown online</Pending>
          </div>
          <div className="rounded-3xl bg-navy-50 p-7">
            <h2 className="font-display text-2xl text-navy-950">Until this is connected</h2>
            <p className="mt-3 leading-relaxed text-navy-800">
              Verify reports on the current website at{" "}
              <a href={LIVE_SITE_URL} className="font-medium text-navy-900 underline underline-offset-4">
                www.igcc.in
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
