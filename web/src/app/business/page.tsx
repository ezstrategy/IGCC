import type { Metadata } from "next";
import { services } from "@/content/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Pending } from "@/components/ui/Pending";
import { PageHero } from "@/components/page/PageHero";
import { LinkList } from "@/components/page/LinkList";
import { EnquiryForm } from "@/components/page/EnquiryForm";

export const metadata: Metadata = {
  title: "For business",
  description: "Certification, screening, sorting and inscription for jewellery manufacturers, retailers and diamond traders.",
};

const who = [
  { title: "Manufacturers", text: "Screening and sorting for parcels before setting, and reports for finished pieces." },
  { title: "Retailers", text: "Reports your customers can verify, and screening for stock." },
  { title: "Diamond traders", text: "Origin checks, sorting into lots and inscription for certified stones." },
];

export default function BusinessPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "For business" }]}
        eyebrow="For business"
        title="A laboratory partner for the jewellery trade."
        lead="Certification, screening, sorting and inscription for manufacturers, retailers and diamond traders."
        image={{ src: "/images/diamond-parcels.webp", alt: "Sorting a parcel of small diamonds on a navy tray" }}
      />
      <section className="bg-white pb-section">
        <div className="container-site grid gap-4 md:grid-cols-3">
          {who.map((w) => (
            <div key={w.title} className="rounded-3xl bg-navy-50 p-7">
              <h2 className="font-display text-2xl text-navy-950">{w.title}</h2>
              <p className="mt-3 leading-relaxed text-navy-800">{w.text}</p>
            </div>
          ))}
        </div>
        <div className="container-site mt-16">
          <h2 className="eyebrow text-navy-500">Trade services</h2>
          <div className="mt-5">
            <LinkList items={services.trade.map((s) => ({ href: `/laboratory/${s.slug}`, title: s.name, summary: s.summary }))} />
          </div>
          <Pending className="mt-6">volume pricing, account terms and collection or courier options</Pending>
        </div>
      </section>
      <section id="enquire" className="on-dark relative scroll-mt-24 overflow-hidden bg-navy-950 py-section text-white">
        <div aria-hidden="true" className="glow-ice absolute -top-24 -left-10 size-[30rem] opacity-25" />
        <div className="container-site relative grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow tone="ice">Business enquiry</Eyebrow>
            <h2 className="mt-6 font-display text-display-3">Tell us what you need.</h2>
            <p className="mt-4 text-navy-300">We will reply from the branch you choose.</p>
          </div>
          <div className="text-ink lg:col-span-8">
            <EnquiryForm solid topic="Business" topics={["Certification", ...services.trade.map((s) => s.name), "Something else"]} />
          </div>
        </div>
      </section>
    </>
  );
}
