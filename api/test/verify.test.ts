import { describe, expect, it, vi } from "vitest";
import { NotFoundException } from "@nestjs/common";
import { MysqlCertificateSource, VerifyService, type CertificateSource } from "../src/verify/verify";
import type { Config } from "../src/config";

const config = { VERIFY_SOURCE: "none", HASH_SALT: "salt-salt-salt-salt" } as Config;
const prisma = { verificationLog: { create: vi.fn().mockResolvedValue({}) } };

function serviceWith(source: CertificateSource) {
  const s = new VerifyService(config, prisma as never);
  (s as unknown as { source: CertificateSource }).source = source;
  return s;
}

describe("VerifyService", () => {
  it("returns exactly what the source returns", async () => {
    const report = { reportNumber: "IG-1001", issuedOn: "2026-01-05", fields: [{ label: "Shape", value: "Round" }] };
    await expect(serviceWith({ find: async () => report }).verify("IG-1001", "1.2.3.4")).resolves.toEqual(report);
    const logged = prisma.verificationLog.create.mock.calls.at(-1)![0].data;
    expect(logged.found).toBe(true);
    expect(logged.numberHash).not.toContain("IG-1001");
  });

  it("reports not found as 404", async () => {
    await expect(serviceWith({ find: async () => null }).verify("IG-0000", "")).rejects.toBeInstanceOf(NotFoundException);
  });

  it("reports a source failure as unavailable, not as not found", async () => {
    await expect(serviceWith({ find: async () => { throw new Error("down"); } }).verify("IG-0000", "")).rejects.toMatchObject({ status: 503 });
  });
});

describe("MysqlCertificateSource", () => {
  it("only accepts a single SELECT", () => {
    const base = { VERIFY_MYSQL_URL: "mysql://ro@localhost/x", VERIFY_FIELDS: "{}" } as Config;
    expect(() => new MysqlCertificateSource({ ...base, VERIFY_SQL: "DELETE FROM certificates" })).toThrow();
    expect(() => new MysqlCertificateSource({ ...base, VERIFY_SQL: "SELECT 1; DROP TABLE x" })).toThrow();
  });
});
