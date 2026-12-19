// Creates the first admin user. Usage:
//   ADMIN_EMAIL=you@igcc.in ADMIN_NAME="Your name" ADMIN_PASSWORD='a long passphrase' npm run create-admin (or in Docker: node dist/cli/create-admin.js)
// The user must set up an authenticator app (2FA) at first sign-in before anything else works.
import { PrismaPg } from "@prisma/adapter-pg";
import argon2 from "argon2";
import { PrismaClient } from "../generated/prisma/client";

async function main() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  const name = process.env.ADMIN_NAME ?? "Administrator";
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (!email || password.length < 12) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters)");
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });
  const passwordHash = await argon2.hash(password, { type: argon2.argon2id });
  await prisma.adminUser.upsert({ where: { email }, update: { passwordHash, role: "ADMIN", active: true }, create: { email, name, passwordHash, role: "ADMIN" } });
  console.log(`Admin ${email} is ready. Sign in and set up 2FA.`);
  await prisma.$disconnect();
}

void main();
