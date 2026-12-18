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
export type NavGroup = { label: string; href: string; columns?: { heading: string; links: NavLink[] }[]; feature?: NavLink };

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

export const programmes = [
  { slug: "diamond-grading", name: "Professional diamond grading", summary: "Grading diamonds the way a laboratory does.", learn: ["The four Cs and how each is assessed", "Working with a loupe, microscope and grading tools", "Reading and writing a grading report"] },
  { slug: "gemology", name: "Gemology", summary: "Identifying gemstones and understanding their properties.", learn: ["Gem species and their properties", "Identification with standard gem instruments", "Recognising synthetics, simulants and treatments"] },
  { slug: "laboratory-training", name: "Practical laboratory training", summary: "Time at the bench with laboratory instruments.", learn: ["Supervised work on real stones", "Laboratory routines and record keeping"] },
  { slug: "jewellery-design", name: "Jewellery design", summary: "Designing jewellery from sketch to finished concept.", learn: ["Sketching and rendering", "Designing around stones and settings"] },
  { slug: "internships", name: "Internships", summary: "Working placements inside IGCC's laboratory.", learn: ["Hands-on work alongside IGCC gemologists"] },
  { slug: "careers", name: "Career and placement assistance", summary: "Support in moving from the classroom into the trade.", learn: ["Guidance on roles in laboratories and the jewellery trade"] },
] as const;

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

export const mainNav: NavGroup[] = [
  {
    label: "Laboratory",
    href: "/laboratory",
    columns: [
      {
        heading: "Certification",
        links: services.certification.map((s) => ({ label: s.name, href: `/laboratory/${s.slug}` })),
      },
      {
        heading: "Trade services",
        links: services.trade.map((s) => ({ label: s.name, href: `/laboratory/${s.slug}` })),
      },
    ],
    feature: {
      label: "Verify your report",
      href: "/verify",
      description: "Check an IGCC report number against IGCC's records.",
    },
  },
  {
    label: "School of Gemology",
    href: "/school",
    columns: [
      {
        heading: "Study",
        links: [
          { label: "All courses", href: "/school/courses" },
          { label: "Admissions", href: "/school/admissions" },
          { label: "Internships and careers", href: "/school/careers" },
        ],
      },
    ],
    feature: {
      label: "Admission enquiry",
      href: "/school/admissions#enquire",
      description: "Ask about upcoming batches, fees and eligibility.",
    },
  },
  { label: "For business", href: "/business" },
  { label: "Knowledge", href: "/knowledge" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Laboratory",
    links: [
      { label: "Diamond certification", href: "/laboratory/diamond-certification" },
      { label: "Lab-grown identification", href: "/laboratory/lab-grown-diamond-identification" },
      { label: "Gemstone certification", href: "/laboratory/gemstone-certification" },
      { label: "Jewellery certification", href: "/laboratory/jewellery-certification" },
      { label: "All services", href: "/laboratory" },
    ],
  },
  {
    heading: "School of Gemology",
    links: [
      { label: "Courses", href: "/school/courses" },
      { label: "Admissions", href: "/school/admissions" },
      { label: "Internships and careers", href: "/school/careers" },
    ],
  },
  {
    heading: "IGCC",
    links: [
      { label: "Verify a report", href: "/verify" },
      { label: "For business", href: "/business" },
      { label: "Knowledge centre", href: "/knowledge" },
      { label: "About", href: "/about" },
      { label: "Branches", href: "/branches" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
