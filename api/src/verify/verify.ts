import { Controller, Get, Inject, Injectable, Logger, NotFoundException, OnModuleDestroy, Param, Req, ServiceUnavailableException, BadRequestException } from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import type { Request } from "express";
import mysql from "mysql2/promise";
import { CONFIG, type Config } from "../config";
import { PrismaService } from "../prisma.service";
import { clientIp, hashValue } from "../common/util";

export type VerifiedReport = { reportNumber: string; issuedOn: string | null; fields: { label: string; value: string }[] };

/** Where certificate records are read from. Implementations must be read-only. */
export interface CertificateSource {
  find(reportNumber: string): Promise<VerifiedReport | null>;
}

const REPORT_PATTERN = /^[A-Za-z0-9-]{4,32}$/;

/**
 * Reads IGCC's existing certificate database (the current www.igcc.in Laravel app
 * uses MySQL) through a read-only database user and one parameterised SELECT.
 * The query, the columns to show and their labels are configuration, so they can be
 * set once IGCC shares the schema, without code changes. Nothing is ever written.
 */
export class MysqlCertificateSource implements CertificateSource {
  private readonly pool: mysql.Pool;
  private readonly fields: Record<string, string>;
  constructor(private readonly config: Config) {
    if (!config.VERIFY_MYSQL_URL || !config.VERIFY_SQL) throw new Error("VERIFY_MYSQL_URL and VERIFY_SQL are required for VERIFY_SOURCE=mysql");
    if (!/^\s*select\b/i.test(config.VERIFY_SQL) || /;\s*\S/.test(config.VERIFY_SQL)) throw new Error("VERIFY_SQL must be a single SELECT statement");
    this.pool = mysql.createPool({ uri: config.VERIFY_MYSQL_URL, connectionLimit: 4, dateStrings: true });
    this.fields = JSON.parse(config.VERIFY_FIELDS) as Record<string, string>;
  }

  async find(reportNumber: string) {
    // Every ? in VERIFY_SQL gets the report number, so one SELECT can UNION the current
    // and older certificate tables.
    const values = Array.from(this.config.VERIFY_SQL.matchAll(/\?/g), () => reportNumber);
    const [rows] = await this.pool.query({ sql: this.config.VERIFY_SQL, values, timeout: 5000 });
    const row = (rows as Record<string, unknown>[])[0];
    if (!row) return null;
    const str = (v: unknown) => (v == null ? "" : String(v));
    return {
      reportNumber: str(row[this.config.VERIFY_NUMBER_COLUMN]) || reportNumber,
      issuedOn: this.config.VERIFY_DATE_COLUMN ? str(row[this.config.VERIFY_DATE_COLUMN]) || null : null,
      fields: Object.entries(this.fields)
        .map(([col, label]) => ({ label, value: str(row[col]) }))
        .filter((f) => f.value !== ""),
    };
  }

  end() {
    return this.pool.end();
  }
}

@Injectable()
export class VerifyService implements OnModuleDestroy {
  private readonly log = new Logger(VerifyService.name);
  readonly source: CertificateSource | null;
  constructor(@Inject(CONFIG) private readonly config: Config, private readonly prisma: PrismaService) {
    this.source = config.VERIFY_SOURCE === "mysql" ? new MysqlCertificateSource(config) : null;
  }

  async verify(reportNumber: string, ip: string) {
    if (!REPORT_PATTERN.test(reportNumber)) throw new BadRequestException({ error: "invalid_number" });
    if (!this.source) throw new ServiceUnavailableException({ error: "not_configured" });
    let report: VerifiedReport | null;
    try {
      report = await this.source.find(reportNumber);
    } catch (e) {
      this.log.error(`Certificate lookup failed: ${String(e)}`);
      throw new ServiceUnavailableException({ error: "unavailable" });
    }
    await this.prisma.verificationLog.create({
      data: { numberHash: hashValue(this.config.HASH_SALT, reportNumber.toUpperCase()), found: !!report, ipHash: ip ? hashValue(this.config.HASH_SALT, ip) : null },
    });
    if (!report) throw new NotFoundException({ error: "not_found" });
    return report;
  }

  async onModuleDestroy() {
    if (this.source instanceof MysqlCertificateSource) await this.source.end();
  }
}

@Controller("verify")
export class VerifyController {
  constructor(private readonly service: VerifyService) {}

  @Get(":number")
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  verify(@Param("number") number: string, @Req() req: Request) {
    return this.service.verify(number, clientIp(req));
  }
}
