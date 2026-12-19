import type { Metadata } from "next";
import { Pending } from "@/components/ui/Pending";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = { alternates: { canonical: "/terms" }, title: "Terms of use" };

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Terms of use" }]} eyebrow="Legal" title="Terms of use" lead="This page will hold IGCC's terms of use, reviewed before the site launches.">
        <Pending>the approved terms of use text</Pending>
      </PageHero>
      <div className="pb-section" />
    </>
  );
}
