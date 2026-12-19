// Seeds the course list with the programmes already shown on the website.
// Durations, fees and eligibility are left empty until IGCC enters them in the admin.
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

const courses = [
  { slug: "diamond-grading", name: "Professional diamond grading", summary: "Grading diamonds the way a laboratory does.", learn: ["The four Cs and how each is assessed", "Working with a loupe, microscope and grading tools", "Reading and writing a grading report"] },
  { slug: "gemology", name: "Gemology", summary: "Identifying gemstones and understanding their properties.", learn: ["Gem species and their properties", "Identification with standard gem instruments", "Recognising synthetics, simulants and treatments"] },
  { slug: "laboratory-training", name: "Practical laboratory training", summary: "Time at the bench with laboratory instruments.", learn: ["Supervised work on real stones", "Laboratory routines and record keeping"] },
  { slug: "jewellery-design", name: "Jewellery design", summary: "Designing jewellery from sketch to finished concept.", learn: ["Sketching and rendering", "Designing around stones and settings"] },
  { slug: "internships", name: "Internships", summary: "Working placements inside IGCC's laboratory.", learn: ["Hands-on work alongside IGCC gemologists"] },
  { slug: "careers", name: "Career and placement assistance", summary: "Support in moving from the classroom into the trade.", learn: ["Guidance on roles in laboratories and the jewellery trade"] },
];

async function main() {
  for (const [i, c] of courses.entries()) {
    await prisma.course.upsert({ where: { slug: c.slug }, update: {}, create: { ...c, published: true, sortOrder: i } });
  }
  console.log(`Seeded ${courses.length} courses`);
}

main().finally(() => prisma.$disconnect());
