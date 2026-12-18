import { Branches } from "@/components/home/Branches";
import { Business } from "@/components/home/Business";
import { ClosingCta } from "@/components/home/ClosingCta";
import { Divisions } from "@/components/home/Divisions";
import { Hero } from "@/components/home/Hero";
import { ImageStrip } from "@/components/home/ImageStrip";
import { Knowledge } from "@/components/home/Knowledge";
import { Process } from "@/components/home/Process";
import { School } from "@/components/home/School";
import { Services } from "@/components/home/Services";
import { VerifyBand } from "@/components/home/VerifyBand";
import { branches } from "@/content/site";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "International Gemological Certification Centre",
  alternateName: "IGCC",
  url: "https://www.igcc.in",
  logo: "https://www.igcc.in/brand/logo-stacked-navy.png",
  // Only branches whose details IGCC has confirmed are listed.
  department: branches
    .filter((b) => b.address.length > 0)
    .map((b) => ({
      "@type": "LocalBusiness",
      name: `International Gemological Certification Centre, ${b.city}`,
      telephone: b.phone?.tel,
      address: {
        "@type": "PostalAddress",
        streetAddress: b.address.slice(0, -1).join(", "),
        addressLocality: b.alias ?? b.city,
        addressRegion: b.state,
        postalCode: b.postalCode,
        addressCountry: "IN",
      },
    })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <Hero />
      <Divisions />
      <Services />
      <ImageStrip />
      <Process />
      <VerifyBand />
      <School />
      <Business />
      <Branches />
      <Knowledge />
      <ClosingCta />
    </>
  );
}
