import type { Metadata } from "next";
import { Pending } from "@/components/ui/Pending";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = { alternates: { canonical: "/privacy" }, title: "Privacy policy" };

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Privacy policy" }]} eyebrow="Legal" title="Privacy policy" lead="This page will hold IGCC's privacy policy, reviewed before the site launches.">
        <Pending>the approved privacy policy text</Pending>
      </PageHero>
      <div className="pb-section" />
    </>
  );
}
