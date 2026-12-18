import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

const audiences = [
  { name: "Jewellery manufacturers", body: "Certification and screening for production batches." },
  { name: "Retailers", body: "Reports your customers can verify for themselves." },
  { name: "Diamond traders", body: "Screening, sorting and assortment of loose diamonds." },
];

export function Business() {
  return (
    <section aria-labelledby="business-title" className="on-dark bg-ink py-section text-white">
      <div className="container-site">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow tone="ice" index="05">
              For business
            </Eyebrow>
            <h2 id="business-title" className="mt-6 font-display text-display-2">
              A laboratory partner for the jewellery trade.
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <ButtonLink href="/business#enquire" variant="inverse" size="lg" arrow>
              Start a business enquiry
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal className="mt-16">
          <Photo
            src="/images/diamond-parcels.webp"
            alt="Sorting a parcel of small diamonds on a navy tray, with tweezers and a scale"
            ratio="21/9"
            sizes="100vw"
            className="max-md:aspect-[4/3]!"
          />
        </Reveal>
        <div className="mt-16 grid gap-px bg-white/12 md:grid-cols-3">
          {audiences.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.06} className="bg-ink py-8 md:px-8 md:first:pl-0">
              <h3 className="font-display text-display-4">{a.name}</h3>
              <p className="mt-3 leading-relaxed text-navy-300">{a.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
