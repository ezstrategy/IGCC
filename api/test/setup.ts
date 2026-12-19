import { execSync } from "node:child_process";
import { Client } from "pg";
import { Test } from "@nestjs/testing";
import type { NestExpressApplication } from "@nestjs/platform-express";
import { AppModule } from "../src/app.module";
import { configureApp } from "../src/main";
import { PrismaService } from "../src/prisma.service";

export const TEST_DB = process.env.TEST_DATABASE_URL ?? "postgresql://igcc:igcc-local@localhost:5432/igcc_test?schema=public";

export function testEnv(extra: Record<string, string> = {}) {
  Object.assign(process.env, {
    NODE_ENV: "test",
    DATABASE_URL: TEST_DB,
    JWT_SECRET: "test-secret-0123456789abcdef",
    HASH_SALT: "test-salt-0123456789",
    CORS_ORIGINS: "http://localhost:3000",
    TURNSTILE_SECRET: "",
    VERIFY_SOURCE: "none",
    ...extra,
  });
}

let migrated = false;
export async function createApp() {
  testEnv();
  if (!migrated) {
    // Throwaway local test database: start from an empty schema, then apply the real migrations.
    if (!/localhost|127\.0\.0\.1/.test(TEST_DB) || !TEST_DB.includes("_test")) throw new Error("Tests only run against a local *_test database");
    const db = new Client({ connectionString: TEST_DB });
    await db.connect();
    await db.query("DROP SCHEMA IF EXISTS public CASCADE; CREATE SCHEMA public;");
    await db.end();
    execSync("npx prisma migrate deploy", { env: { ...process.env, DATABASE_URL: TEST_DB }, stdio: "ignore" });
    migrated = true;
  }
  const mod = await Test.createTestingModule({ imports: [AppModule] }).compile();
  const app = configureApp(mod.createNestApplication<NestExpressApplication>({ bodyParser: false }));
  await app.init();
  return { app, prisma: app.get(PrismaService) };
}
