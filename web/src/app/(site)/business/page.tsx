import type { Metadata } from "next";
import { services } from "@/content/site";
import { PageHero } from "@/components/page/PageHero";
import { ServiceGrid } from "@/components/page/ServiceGrid";
import { EnquiryForm } from "@/components/page/EnquiryForm";

export const metadata: Metadata = {
  alternates: { canonical: "/business" },
  title: "For business",
  description: "Certification, screening, sorting and inscription for jewellery manufacturers, retailers and diamond traders.",
};

export default function BusinessPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "For business" }]}
        eyebrow="For business"
        title="A laboratory partner for the jewellery trade."
        lead="For manufacturers, retailers and diamond traders: certification, screening, sorting and inscription."
        image={{ src: "/images/diamond-parcels.webp", alt: "Sorting a parcel of small diamonds on a navy tray" }}
      />
      <section className="bg-white py-section">
        <div className="container-site">
          <h2 className="font-display text-display-3 text-navy-950">Trade services</h2>
          <div className="mt-8">
            <ServiceGrid items={services.trade} />
          </div>
        </div>
      </section>
      <section id="enquire" className="scroll-mt-24 bg-ice-50 py-section">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-display-3 text-navy-950">Business enquiry</h2>
            <p className="mt-4 text-muted">Tell us what you need. We reply from the branch you choose.</p>
          </div>
          <div className="lg:col-span-8">
            <EnquiryForm type="BUSINESS" topic="Business" topics={["Certification", ...services.trade.map((s) => s.name), "Something else"]} solid />
          </div>
        </div>
      </section>
    </>
  );
}
