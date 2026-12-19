// Seeds the course list with the courses IGCC publishes on courses.igcc.in (read 2026-12-19).
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

const courses = [
  {
    slug: "diamond-grading",
    name: "Professional Diamond Grading Course",
    summary: "Learn to grade diamonds in a working certification lab, with real stones and instruments.",
    duration: "2 months, Monday to Friday, 10 am to 12:30 pm",
    fee: "₹30,000 in total, including the ₹5,000 admission fee",
    eligibility: "No experience needed. Suits beginners, jewellery shop staff and family business owners.",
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
    batch: { branch: "Kozhikode", startDate: new Date("2027-01-11T00:00:00+05:30") },
  },
  {
    slug: "jewellery-design",
    name: "Jewellery Designing: Hand Sketching (coming soon)",
    summary: "Freehand jewellery design, from first sketch to a finished portfolio.",
    learn: ["Freehand sketching of rings, pendants and earrings", "Shading for metals and stones", "Building a design portfolio"],
  },
];

async function main() {
  for (const [i, c] of courses.entries()) {
    const { batch, ...data } = c;
    await prisma.course.upsert({
      where: { slug: c.slug },
      update: {},
      create: { ...data, published: true, sortOrder: i, batches: batch ? { create: batch } : undefined },
    });
  }
  console.log(`Seeded ${courses.length} courses`);
}

main().finally(() => prisma.$disconnect());
