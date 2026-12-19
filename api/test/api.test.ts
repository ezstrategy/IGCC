import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import argon2 from "argon2";
import { generateSync } from "otplib";
import type { NestExpressApplication } from "@nestjs/platform-express";
import { createApp } from "./setup";
import type { PrismaService } from "../src/prisma.service";

let app: NestExpressApplication;
let prisma: PrismaService;
const http = () => request(app.getHttpServer());
const enquiry = { type: "GENERAL", name: "Asha", phone: "+91 98765 43210", branch: "Thrissur", consent: true, message: "Hello" };

async function makeUser(email: string, role: "ADMIN" | "STAFF" | "EDITOR", totpSecret?: string) {
  return prisma.adminUser.create({
    data: { email, name: email, role, passwordHash: await argon2.hash("correct horse battery"), totpSecret, totpEnabled: !!totpSecret },
  });
}
async function signIn(email: string, code?: string) {
  const res = await http().post("/auth/login").send({ email, password: "correct horse battery", code });
  return { res, cookie: res.headers["set-cookie"] as unknown as string[] };
}
const SECRET = "JBSWY3DPEHPK3PXPJBSWY3DPEHPK3PXP";

beforeAll(async () => ({ app, prisma } = await createApp()));
afterAll(async () => app?.close());
beforeEach(async () => {
  await prisma.auditLog.deleteMany();
  await prisma.enquiry.deleteMany();
  await prisma.batch.deleteMany();
  await prisma.course.deleteMany();
  await prisma.adminUser.deleteMany();
  await prisma.verificationLog.deleteMany();
});

describe("public enquiries", () => {
  it("stores a valid enquiry without the raw IP", async () => {
    const res = await http().post("/enquiries").send(enquiry).expect(201);
    const row = await prisma.enquiry.findUniqueOrThrow({ where: { id: res.body.id } });
    expect(row).toMatchObject({ name: "Asha", branch: "Thrissur", status: "NEW" });
    expect(row.ipHash).not.toContain(".");
  });

  it("rejects bad input, unknown branches and missing consent", async () => {
    await http().post("/enquiries").send({ ...enquiry, phone: "abc" }).expect(400);
    await http().post("/enquiries").send({ ...enquiry, branch: "Mumbai" }).expect(400);
    await http().post("/enquiries").send({ ...enquiry, consent: false }).expect(400);
    expect(await prisma.enquiry.count()).toBe(0);
  });
});

describe("admin sign-in", () => {
  it("requires 2FA setup before any admin data", async () => {
    await makeUser("new@igcc.in", "ADMIN");
    const { res, cookie } = await signIn("new@igcc.in");
    expect(res.status).toBe(200);
    expect(res.body.setupRequired).toBe(true);
    await http().get("/admin/enquiries").set("Cookie", cookie).expect(403);
    await http().get("/auth/me").set("Cookie", cookie).expect(200);
  });

  it("asks for the authenticator code and accepts a valid one", async () => {
    await makeUser("a@igcc.in", "ADMIN", SECRET);
    expect((await signIn("a@igcc.in")).res.body.error).toBe("code_required");
    expect((await signIn("a@igcc.in", "000000")).res.status).toBe(401);
    const ok = await signIn("a@igcc.in", generateSync({ secret: SECRET }));
    expect(ok.res.status).toBe(200);
    await http().get("/admin/enquiries").set("Cookie", ok.cookie).expect(200);
  });

  it("locks the account after five failures", async () => {
    await makeUser("b@igcc.in", "STAFF", SECRET);
    for (let i = 0; i < 5; i++) await http().post("/auth/login").send({ email: "b@igcc.in", password: "wrong" });
    const res = await signIn("b@igcc.in", generateSync({ secret: SECRET }));
    expect(res.res.status).toBe(403);
    expect(res.res.body.error).toBe("locked");
  });

  it("gives the same answer for an unknown email", async () => {
    const res = await http().post("/auth/login").send({ email: "nobody@igcc.in", password: "x" });
    expect(res.status).toBe(401);
    expect(res.body.error).toBe("invalid_credentials");
  });
});

describe("roles and CSRF", () => {
  it("blocks writes without the admin header and enforces roles", async () => {
    await makeUser("staff@igcc.in", "STAFF", SECRET);
    const { cookie } = await signIn("staff@igcc.in", generateSync({ secret: SECRET }));
    const { body } = await http().post("/enquiries").send(enquiry);
    await http().patch(`/admin/enquiries/${body.id}`).set("Cookie", cookie).send({ status: "CLOSED" }).expect(403);
    await http().patch(`/admin/enquiries/${body.id}`).set("Cookie", cookie).set("X-IGCC-Admin", "1").send({ status: "CLOSED" }).expect(200);
    await http().get("/admin/courses").set("Cookie", cookie).expect(403);
    await http().get("/admin/users").set("Cookie", cookie).expect(403);
    expect(await prisma.auditLog.count({ where: { action: "enquiry.update" } })).toBe(1);
  });

  it("rejects requests with no session", async () => {
    await http().get("/admin/enquiries").expect(401);
  });
});

describe("courses", () => {
  it("lists only published courses and upcoming, not-closed batches", async () => {
    await makeUser("ed@igcc.in", "EDITOR", SECRET);
    const { cookie } = await signIn("ed@igcc.in", generateSync({ secret: SECRET }));
    const h = { Cookie: cookie, "X-IGCC-Admin": "1" } as unknown as Record<string, string>;
    const c = (await http().post("/admin/courses").set(h).send({ slug: "gemology", name: "Gemology", summary: "Gems.", published: true })).body;
    await http().post("/admin/courses").set(h).send({ slug: "draft", name: "Draft", summary: "Hidden." }).expect(201);
    const future = new Date(Date.now() + 30 * 86400_000).toISOString().slice(0, 10);
    const past = new Date(Date.now() - 30 * 86400_000).toISOString().slice(0, 10);
    await http().post("/admin/batches").set(h).send({ courseId: c.id, branch: "Kozhikode", startDate: future, seats: 20 }).expect(201);
    await http().post("/admin/batches").set(h).send({ courseId: c.id, branch: "Thrissur", startDate: past }).expect(201);
    await http().post("/admin/courses").set(h).send({ slug: "gemology", name: "Dup", summary: "x" }).expect(409);
    const list = (await http().get("/courses").expect(200)).body;
    expect(list.map((x: { slug: string }) => x.slug)).toEqual(["gemology"]);
    expect(list[0].batches).toHaveLength(1);
    expect(list[0].batches[0].branch).toBe("Kozhikode");
  });
});

describe("rate limits", () => {
  it("limits sign-in attempts per minute", async () => {
    process.env.THROTTLE_IN_TESTS = "1";
    try {
      const codes: number[] = [];
      for (let i = 0; i < 12; i++) codes.push((await http().post("/auth/login").send({ email: "x@igcc.in", password: "x" })).status);
      expect(codes).toContain(429);
    } finally {
      delete process.env.THROTTLE_IN_TESTS;
    }
  });
});

describe("verification", () => {
  it("says not configured and never invents a result", async () => {
    const res = await http().get("/verify/ABC-1234").expect(503);
    expect(res.body.error).toBe("not_configured");
    await http().get("/verify/bad%20number!").expect(400);
  });
});

describe("security hardening", () => {
  it("refuses a code that was already used", async () => {
    await makeUser("replay@igcc.in", "ADMIN", SECRET);
    const code = generateSync({ secret: SECRET });
    expect((await signIn("replay@igcc.in", code)).res.status).toBe(200);
    expect((await signIn("replay@igcc.in", code)).res.status).toBe(401);
  });

  it("ends a session at once when the account is deactivated or its role changes", async () => {
    const u = await makeUser("gone@igcc.in", "ADMIN", SECRET);
    const { cookie } = await signIn("gone@igcc.in", generateSync({ secret: SECRET }));
    await http().get("/admin/users").set("Cookie", cookie).expect(200);
    await prisma.adminUser.update({ where: { id: u.id }, data: { role: "STAFF" } });
    await http().get("/admin/users").set("Cookie", cookie).expect(403);
    await prisma.adminUser.update({ where: { id: u.id }, data: { active: false } });
    await http().get("/admin/enquiries").set("Cookie", cookie).expect(401);
  });

  it("ends a full session when its 2FA is reset", async () => {
    const u = await makeUser("reset@igcc.in", "ADMIN", SECRET);
    const { cookie } = await signIn("reset@igcc.in", generateSync({ secret: SECRET }));
    await prisma.adminUser.update({ where: { id: u.id }, data: { totpEnabled: false, totpSecret: null } });
    await http().get("/admin/enquiries").set("Cookie", cookie).expect(401);
  });

  it("rejects line breaks in single-line enquiry fields", async () => {
    await http().post("/enquiries").send({ ...enquiry, name: "Asha\r\nBcc: x@example.com" }).expect(400);
    await http().post("/enquiries").send({ ...enquiry, topic: "a\nb" }).expect(400);
    expect(await prisma.enquiry.count()).toBe(0);
  });

  it("hashes the IP that Caddy passes on, not one the visitor sends", async () => {
    const a = await http().post("/enquiries").set("X-Real-IP", "203.0.113.7").set("CF-Connecting-IP", "198.51.100.1").send(enquiry).expect(201);
    const b = await http().post("/enquiries").set("X-Real-IP", "203.0.113.7").set("CF-Connecting-IP", "198.51.100.2").send(enquiry).expect(201);
    const [ra, rb] = await Promise.all([a, b].map((r) => prisma.enquiry.findUniqueOrThrow({ where: { id: r.body.id } })));
    expect(ra.ipHash).toBe(rb.ipHash);
  });
});
