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

export const services = {
  certification: [
    {
      slug: "diamond-certification",
      name: "Natural diamond certification",
      summary: "Examination and documentation of natural diamonds, loose or set.",
    },
    {
      slug: "lab-grown-diamond-identification",
      name: "Laboratory-grown diamond identification",
      summary: "Separating laboratory-grown diamonds from natural diamonds, with clear disclosure on the report.",
    },
    {
      slug: "diamond-grading",
      name: "Diamond grading",
      summary: "Assessment of a diamond's colour, clarity, cut and carat weight.",
    },
    {
      slug: "gemstone-certification",
      name: "Gemstone certification",
      summary: "Identification of coloured gemstones and documentation of their characteristics.",
    },
    {
      slug: "jewellery-certification",
      name: "Jewellery certification",
      summary: "Reports for finished jewellery, documenting the piece and the stones it carries.",
    },
  ],
  trade: [
    {
      slug: "diamond-screening",
      name: "Diamond screening",
      summary: "Checking diamonds, in parcels or in jewellery, for laboratory-grown stones and simulants.",
    },
    {
      slug: "diamond-sorting",
      name: "Diamond sorting and assortment",
      summary: "Sorting diamonds into consistent lots for manufacturers and traders.",
    },
    {
      slug: "laser-inscription",
      name: "Laser inscription",
      summary: "Inscribing a report number or mark on a diamond's girdle.",
    },
    {
      slug: "security-seals",
      name: "Security seals",
      summary: "Sealed packaging that links a stone to its report.",
    },
  ],
} as const;

export const programmes = [
  { name: "Professional diamond grading", summary: "Grading diamonds the way a laboratory does." },
  { name: "Gemology", summary: "Identifying gemstones and understanding their properties." },
  { name: "Practical laboratory training", summary: "Time at the bench with laboratory instruments." },
  { name: "Jewellery design", summary: "Designing jewellery from sketch to finished concept." },
  { name: "Internships", summary: "Working placements inside IGCC's laboratory." },
  { name: "Career and placement assistance", summary: "Support in moving from the classroom into the trade." },
] as const;

export const branches = [
  { city: "Kozhikode", alias: "Calicut", state: "Kerala", pending: "Street address, phone, hours and map link" },
  { city: "Thrissur", state: "Kerala", pending: "Street address, phone, hours and map link" },
  { city: "Mumbai", state: "Maharashtra", pending: "Street address, phone, hours and map link" },
] as const;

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
      { label: "Branches and contact", href: "/contact" },
    ],
  },
];
