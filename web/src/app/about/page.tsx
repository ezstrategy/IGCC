import type { Metadata } from "next";
import Link from "next/link";
import { branches } from "@/content/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Pending } from "@/components/ui/Pending";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/page/PageHero";
import { CtaBand } from "@/components/page/CtaBand";

export const metadata: Metadata = {
  title: "About IGCC",
  description: "International Gemological Certification Centre: a gemological laboratory and School of Gemology in Kozhikode and Thrissur, Kerala.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        eyebrow="About IGCC"
        title="A laboratory and a school, under one name."
        lead={`The International Gemological Certification Centre certifies diamonds, gemstones and jewellery, and teaches gemology. It works from ${branches.map((b) => b.city).join(" and ")}, Kerala.`}
        image={{ src: "/images/lab-team.webp", alt: "Gemologists at work in an IGCC laboratory", position: "100% center" }}
      />
      <section className="bg-white pb-section">
        <div className="container-site grid gap-4 md:grid-cols-2">
          <Link href="/laboratory" className="on-dark group relative overflow-hidden rounded-3xl bg-navy-900 p-8 text-white md:p-10">
            <div aria-hidden="true" className="glow-ice absolute -right-16 -bottom-16 size-64 opacity-25" />
            <p className="eyebrow relative text-ice-400">IGCC Laboratory</p>
            <p className="relative mt-5 font-display text-display-4">Certification for the trade and the people it serves.</p>
          </Link>
          <Link href="/school" className="group rounded-3xl bg-ice-100 p-8 text-navy-950 md:p-10">
            <p className="eyebrow text-navy-700">IGCC School of Gemology</p>
            <p className="mt-5 font-display text-display-4">Gemology, taught next to a working laboratory.</p>
          </Link>
        </div>
      </section>
      <section className="relative overflow-hidden bg-ice-50 py-section">
        <div aria-hidden="true" className="glow-ice absolute -top-24 right-0 size-[28rem] opacity-60" />
        <div className="container-site relative grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <Eyebrow>Our story</Eyebrow>
            <h2 className="mt-6 font-display text-display-3 text-navy-950">To be written with IGCC.</h2>
            <p className="mt-5 max-w-lg leading-relaxed text-navy-800">
              This section will tell how IGCC began, who leads it and the standards it works to. We will only publish facts IGCC has confirmed.
            </p>
            <Pending className="mt-6">founding year and story, leadership, memberships or accreditations, laboratory equipment</Pending>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-6">
            <Photo src="/images/gemologist-microscope.webp" alt="Gemologist at a microscope" ratio="4/3" position="50% center" className="rounded-3xl" />
          </Reveal>
        </div>
      </section>
      <div className="pt-section" />
      <CtaBand title="Visit a branch." text="Kozhikode (Calicut) and Thrissur." href="/branches" label="See branches" secondary={{ href: "/contact", label: "Contact" }} />
    </>
  );
}
