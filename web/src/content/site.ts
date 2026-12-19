/**
 * Site content for the IGCC 2.0 homepage and navigation.
 *
 * Rules (from the project brief):
 * - No invented statistics, testimonials, dates, accreditations or claims.
 * - Anything IGCC has not yet confirmed is marked with `pending` and is shown
 *   on review builds by the <Pending> component, so gaps are visible.
 * - This file is the stand-in for the CMS. In Phase 4/5 these records move to
 *   PostgreSQL and are edited from admin.igcc.in.
 */

export type NavLink = { label: string; href: string; description?: string };

export const LIVE_SITE_URL = "https://www.igcc.in";

export type Service = {
  slug: string;
  name: string;
  summary: string;
  /** Two or three sentences for the service page. General description, no unconfirmed specifics. */
  intro: string;
  /** What the service looks at. General gemological practice; IGCC to confirm against its reports. */
  covers: readonly string[];
  audience: string;
  image: { src: string; alt: string; position?: string };
};

const img = {
  tweezers: { src: "/images/gemologist-tweezers.webp", alt: "Gemologist examining a diamond held in tweezers", position: "center 40%" },
  loupe: { src: "/images/loupe-diamond.webp", alt: "A round brilliant diamond seen through a 10x loupe" },
  sapphire: { src: "/images/blue-sapphire.webp", alt: "A cushion-cut blue sapphire" },
  pink: { src: "/images/pink-diamond.webp", alt: "A pink pear-shaped diamond held in tweezers" },
  parcels: { src: "/images/diamond-parcels.webp", alt: "Sorting a parcel of small diamonds on a navy tray" },
  microscope: { src: "/images/gemologist-microscope.webp", alt: "Gemologist at a microscope", position: "50% center" },
  dish: { src: "/images/diamond-lab.webp", alt: "A round brilliant diamond on a glass dish in an IGCC laboratory" },
  dishWide: { src: "/images/diamond-lab-wide.webp", alt: "A round brilliant diamond on a glass dish in an IGCC laboratory, under the IGCC logo", position: "center top" },
} as const;

export const services: { certification: readonly Service[]; trade: readonly Service[] } = {
  certification: [
    {
      slug: "diamond-certification",
      name: "Natural diamond certification",
      summary: "Examination and documentation of natural diamonds, loose or set.",
      intro: "Natural diamonds are examined to confirm they are natural and to document what the laboratory observes. The result is a numbered report that can be checked against IGCC's records.",
      covers: ["Identification as a natural diamond", "Measurements and weight", "Colour and clarity observations", "Cut and finish, for polished stones"],
      audience: "Jewellers, traders and private owners of loose or set diamonds.",
      image: img.dish,
    },
    {
      slug: "lab-grown-diamond-identification",
      name: "Laboratory-grown diamond identification",
      summary: "Separating laboratory-grown diamonds from natural diamonds, with clear disclosure on the report.",
      intro: "Laboratory-grown diamonds are the same material as natural diamonds, so telling them apart needs laboratory testing. IGCC identifies the origin of a diamond and states it clearly on the report.",
      covers: ["Natural or laboratory-grown origin", "Detection of diamond simulants", "Clear origin disclosure on the report"],
      audience: "Anyone buying, selling or insuring diamonds who needs certainty about origin.",
      image: img.tweezers,
    },
    {
      slug: "diamond-grading",
      name: "Diamond grading",
      summary: "Assessment of a diamond's colour, clarity, cut and carat weight.",
      intro: "Grading assesses the qualities that set a diamond's value: colour, clarity, cut and carat weight. Each is recorded in a consistent way so that stones can be compared.",
      covers: ["Colour grade", "Clarity grade and characteristics", "Cut proportions and finish", "Carat weight"],
      audience: "Retailers and buyers who need a consistent description of a diamond.",
      image: img.pink,
    },
    {
      slug: "gemstone-certification",
      name: "Gemstone certification",
      summary: "Identification of coloured gemstones and documentation of their characteristics.",
      intro: "Coloured gemstones are identified by species and variety, and their visible characteristics are documented. Where a stone shows signs of treatment, the report says so.",
      covers: ["Species and variety", "Natural or synthetic", "Indications of treatment", "Measurements, weight, shape and cut"],
      audience: "Gem dealers, jewellers and collectors of rubies, sapphires, emeralds and other coloured stones.",
      image: img.sapphire,
    },
    {
      slug: "jewellery-certification",
      name: "Jewellery certification",
      summary: "Reports for finished jewellery, documenting the piece and the stones it carries.",
      intro: "Finished pieces are documented as a whole: the piece itself and the stones set in it. This gives buyers and sellers a clear record of what a piece contains.",
      covers: ["Description of the piece", "Identification of the main and side stones", "Total and individual weights where measurable"],
      audience: "Jewellery manufacturers, retailers and their customers.",
      image: img.microscope,
    },
  ],
  trade: [
    {
      slug: "diamond-screening",
      name: "Diamond screening",
      summary: "Checking diamonds, in parcels or in jewellery, for laboratory-grown stones and simulants.",
      intro: "Screening checks diamonds in bulk, in parcels or set in jewellery, to find laboratory-grown stones and simulants before they reach a customer.",
      covers: ["Parcels of loose small and larger stones", "Diamonds set in finished jewellery", "Referral of flagged stones for full testing"],
      audience: "Manufacturers, traders and retailers buying or selling diamonds in volume.",
      image: img.parcels,
    },
    {
      slug: "diamond-sorting",
      name: "Diamond sorting and assortment",
      summary: "Sorting diamonds into consistent lots for manufacturers and traders.",
      intro: "Sorting divides a parcel of diamonds into consistent lots, so stones can be matched, priced and set with confidence.",
      covers: ["Sorting by size", "Sorting by colour and clarity", "Lots prepared for matching and setting"],
      audience: "Manufacturers and traders working with parcels of diamonds.",
      image: img.parcels,
    },
    {
      slug: "laser-inscription",
      name: "Laser inscription",
      summary: "Inscribing a report number or mark on a diamond's girdle.",
      intro: "A fine inscription on the girdle of a diamond links the stone to its report. It is visible under magnification and does not change how the diamond looks to the eye.",
      covers: ["Report number inscription", "Custom marks and messages", "Inscription on certified stones"],
      audience: "Owners and traders who want a permanent link between a diamond and its report.",
      image: img.loupe,
    },
    {
      slug: "security-seals",
      name: "Security seals",
      summary: "Sealed packaging that links a stone to its report.",
      intro: "Sealed packaging keeps a stone and its report together, so a buyer can see the stone has not been swapped since it was examined.",
      covers: ["Tamper-evident sealed packaging", "Report details on the seal", "For loose diamonds and gemstones"],
      audience: "Traders and retailers who send or sell certified stones.",
      image: img.tweezers,
    },
  ],
};

export const allServices = [...services.certification, ...services.trade];

export type Programme = {
  slug: string;
  name: string;
  summary: string;
  learn: readonly string[];
  duration?: string;
  timing?: string;
  fee?: string;
  eligibility?: string;
  nextBatch?: string;
  award?: string;
  comingSoon?: boolean;
};

/** Course details as published by IGCC on courses.igcc.in (read 2026-12-19). */
export const programmes: readonly Programme[] = [
  {
    slug: "diamond-grading",
    name: "Professional Diamond Grading Course",
    summary: "Learn to grade diamonds in a working certification lab, with real stones and instruments.",
    duration: "2 months, Monday to Friday",
    timing: "10 am to 12:30 pm",
    fee: "₹30,000 in total. This includes the ₹5,000 admission fee; the balance of ₹25,000 is paid as agreed with the office.",
    eligibility: "No experience needed. The course starts from the basics and suits beginners, jewellery shop staff and family business owners.",
    nextBatch: "11 January 2027 at IGCC Calicut. Seats are limited. A Thrissur batch is planned for later.",
    award: "IGCC Certificate of Completion with a unique number and a QR code for online verification.",
    learn: [
      "Diamond fundamentals: formation, crystal structure, properties and the journey from mine to market",
      "Tools of the lab: 10× loupe, microscope, tweezers, scales, gauges and testers",
      "Carat and measurement: weighing, measuring and estimating weight for loose and mounted stones",
      "Colour grading: the D to Z scale, master stones, lighting and fluorescence",
      "Clarity grading: inclusions and blemishes, plotting, and grading from FL to I",
      "Cut, shapes and proportions: round brilliant and fancy shapes, symmetry and polish",
      "Natural, lab-grown and simulants: telling CVD, HPHT and natural diamonds apart, plus moissanite, CZ and treatments",
      "Grading reports and jewellery: reading and writing reports, and checking diamonds set in jewellery",
    ],
  },
  {
    slug: "jewellery-design",
    name: "Jewellery Designing: Hand Sketching",
    summary: "Freehand jewellery design, from first sketch to a finished portfolio.",
    comingSoon: true,
    learn: ["Freehand sketching of rings, pendants and earrings", "Shading for metals and stones", "Building a design portfolio"],
  },
];

/** WhatsApp number for course admissions, from courses.igcc.in. */
export const ADMISSIONS_WHATSAPP = { display: "+91 62824 49448", href: "https://wa.me/916282449448" };

/** Report types IGCC issues (confirmed by IGCC, 2026-12-19). */
export const reportTypes = [
  { code: "J", name: "Jewellery Report", text: "For finished jewellery and the stones set in it." },
  { code: "D", name: "Diamond Grading Report", text: "For loose diamonds, natural or laboratory-grown." },
  { code: "G", name: "Gemstone Identification Report", text: "For coloured gemstones." },
] as const;

/** Example of IGCC's report number format: IGCC-{branch}-{type}-{year}-{serial} (confirmed 2026-12-19). */
export const REPORT_NUMBER_EXAMPLE = "IGCC-CLT-D-26-000123";

export type Article = { slug: string; title: string; summary: string; body: { heading?: string; text: string }[]; image: { src: string; alt: string } };

/**
 * Knowledge centre: short, general gemology primers drafted for IGCC review.
 * They state general gemological knowledge only, nothing about IGCC's own results.
 */
export const articles: Article[] = [
  {
    slug: "four-cs",
    title: "The four Cs of a diamond",
    summary: "Colour, clarity, cut and carat weight, and what each one tells you.",
    image: img.loupe,
    body: [
      { text: "A diamond's quality is usually described by four characteristics. Together they give a consistent way to compare one diamond with another." },
      { heading: "Colour", text: "Most white diamonds show a faint tint of yellow or brown. Colour grading describes how much. The less colour, the rarer the stone." },
      { heading: "Clarity", text: "Nearly all diamonds contain small internal features, called inclusions, or surface marks, called blemishes. Clarity describes their size, number and visibility under 10x magnification." },
      { heading: "Cut", text: "Cut describes the proportions, symmetry and polish of a polished diamond. It decides how well the stone returns light as brightness and fire." },
      { heading: "Carat weight", text: "One carat is 0.2 grams. Two diamonds of the same weight can look different in size, depending on how they are cut." },
    ],
  },
  {
    slug: "natural-and-lab-grown",
    title: "Natural and laboratory-grown diamonds",
    summary: "Why they look the same, and why the difference must be disclosed.",
    image: img.dishWide,
    body: [
      { text: "A laboratory-grown diamond is real diamond: the same carbon crystal as a natural diamond, with the same hardness and sparkle. It is grown in weeks rather than formed over geological time." },
      { heading: "Why they are hard to tell apart", text: "Because the material is the same, a loupe or a simple diamond tester cannot separate them. Identification needs laboratory instruments that read the growth history of the crystal." },
      { heading: "Why disclosure matters", text: "Natural and laboratory-grown diamonds are priced very differently. A buyer has the right to know which one they are paying for, and a laboratory report states the origin clearly." },
      { heading: "Simulants are different", text: "Materials such as cubic zirconia and moissanite only imitate diamond. They are not diamond at all, and a laboratory identifies them as simulants." },
    ],
  },
  {
    slug: "caring-for-jewellery",
    title: "Caring for gemstones and jewellery",
    summary: "Simple habits that keep stones and settings in good condition.",
    image: img.sapphire,
    body: [
      { text: "Gemstones are durable, but not indestructible. A little care keeps them looking their best and protects their settings." },
      { heading: "Store pieces apart", text: "Diamond scratches other gems and other diamonds. Keep each piece in its own pouch or compartment." },
      { heading: "Clean gently", text: "Warm water, mild soap and a soft brush suit most diamonds and sapphires. Softer or porous stones, such as emeralds, opals and pearls, need more care, so ask a jeweller first." },
      { heading: "Check settings", text: "Prongs wear and loosen over time. Have a jeweller check pieces you wear every day, so a stone is not lost." },
    ],
  },
];

export type Branch = {
  city: string;
  alias?: string;
  state: string;
  /** Postal address lines, exactly as supplied by IGCC. Empty until confirmed. */
  address: string[];
  postalCode?: string;
  /** Display phone and tel: value. */
  phone?: { display: string; tel: string };
  /** What IGCC still has to supply for this branch. */
  pending: string;
};

/**
 * Branch details supplied by IGCC on 2026-12-18.
 * The Mumbai branch is not operating, so it is not listed (IGCC, 2026-12-18).
 */
export const branches: Branch[] = [
  {
    city: "Kozhikode",
    alias: "Calicut",
    state: "Kerala",
    address: ["60/4075 Tharif Arcade, First Floor", "Mini Bypass Road, Puthyara", "Calicut 673004"],
    postalCode: "673004",
    phone: { display: "+91 85929 95500", tel: "+918592995500" },
    pending: "opening hours and map link",
  },
  {
    city: "Thrissur",
    state: "Kerala",
    address: ["11/799-K, Thanickal James Tower", "Veliyannur Ring Road", "Thrissur 680021"],
    postalCode: "680021",
    phone: { display: "+91 85929 85500", tel: "+918592985500" },
    pending: "opening hours and map link",
  },
];

/** GSTIN supplied by IGCC for the Kerala branches. */
export const GSTIN_KERALA = "32AAIFI2282G1ZL";

export const mainNav: NavLink[] = [
  { label: "Laboratory", href: "/laboratory" },
  { label: "School", href: "/school" },
  { label: "Business", href: "/business" },
  { label: "Knowledge", href: "/knowledge" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Services",
    links: [
      { label: "Laboratory", href: "/laboratory" },
      { label: "Verify a report", href: "/verify" },
      { label: "For business", href: "/business" },
    ],
  },
  {
    heading: "Learn",
    links: [
      { label: "School of Gemology", href: "/school" },
      { label: "Admission enquiry", href: "/school#enquire" },
      { label: "Knowledge", href: "/knowledge" },
    ],
  },
  {
    heading: "IGCC",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact and branches", href: "/contact" },
    ],
  },
];
