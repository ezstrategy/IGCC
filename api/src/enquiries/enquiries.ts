import { BadRequestException, Body, Controller, Get, HttpCode, Inject, Injectable, Logger, Param, Patch, Post, Query, Req, UseGuards } from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import type { Request } from "express";
import { z } from "zod";
import { CONFIG, type Config } from "../config";
import { PrismaService } from "../prisma.service";
import { AuditService } from "../common/audit.service";
import { MailService } from "../common/mail.service";
import { TurnstileService } from "../common/turnstile.service";
import { ZodPipe, clientIp, hashValue } from "../common/util";
import { AdminGuard, CurrentUser, Roles } from "../auth/guards";
import type { Session } from "../auth/auth.service";

export const BRANCHES = ["Kozhikode", "Thrissur"] as const;

// No control characters (line breaks included) in single-line fields: they end up in email subjects and the admin list.
const singleLine = /^[^\p{Cc}]*$/u;

export const enquirySchema = z.object({
  type: z.enum(["GENERAL", "ADMISSION", "BUSINESS"]),
  name: z.string().trim().min(1).max(120).regex(singleLine),
  phone: z.string().trim().regex(/^\+?[0-9 ()-]{7,20}$/),
  email: z.union([z.string().trim().email().max(200), z.literal("")]).optional(),
  branch: z.enum(BRANCHES),
  topic: z.string().trim().max(120).regex(singleLine).optional(),
  message: z.string().trim().max(2000).optional(),
  consent: z.literal(true),
  turnstileToken: z.string().max(4000).optional(),
});

const listSchema = z.object({
  status: z.enum(["NEW", "IN_PROGRESS", "CLOSED", "SPAM"]).optional(),
  type: z.enum(["GENERAL", "ADMISSION", "BUSINESS"]).optional(),
  branch: z.enum(BRANCHES).optional(),
  page: z.coerce.number().int().min(1).default(1),
});
const updateSchema = z.object({ status: z.enum(["NEW", "IN_PROGRESS", "CLOSED", "SPAM"]).optional(), note: z.string().max(2000).optional() });

@Injectable()
export class EnquiriesService {
  private readonly log = new Logger(EnquiriesService.name);
  constructor(
    private readonly prisma: PrismaService,
    private readonly mail: MailService,
    @Inject(CONFIG) private readonly config: Config,
  ) {}

  async create(input: z.infer<typeof enquirySchema>, ip: string) {
    const e = await this.prisma.enquiry.create({
      data: {
        type: input.type,
        name: input.name,
        phone: input.phone,
        email: input.email || null,
        branch: input.branch,
        topic: input.topic || null,
        message: input.message || null,
        ipHash: ip ? hashValue(this.config.HASH_SALT, ip) : null,
      },
    });
    let notify: Record<string, string> = {};
    try {
      notify = JSON.parse(this.config.ENQUIRY_NOTIFY);
    } catch {
      this.log.warn("ENQUIRY_NOTIFY is not valid JSON");
    }
    const to = notify[e.branch];
    if (to) {
      const label = { GENERAL: "General", ADMISSION: "Admission", BUSINESS: "Business" }[e.type];
      await this.mail.send(
        to,
        `New ${label.toLowerCase()} enquiry: ${e.name}`,
        [`${label} enquiry for ${e.branch}`, "", `Name: ${e.name}`, `Phone: ${e.phone}`, `Email: ${e.email ?? "-"}`, `About: ${e.topic ?? "-"}`, "", e.message ?? "", "", "Open the admin to reply and update its status."].join("\n"),
      );
    }
    return e;
  }
}

@Controller("enquiries")
export class EnquiriesController {
  constructor(private readonly service: EnquiriesService, private readonly turnstile: TurnstileService) {}

  @Post()
  @HttpCode(201)
  @Throttle({ default: { limit: 5, ttl: 10 * 60_000 } })
  async create(@Body(new ZodPipe(enquirySchema)) body: z.infer<typeof enquirySchema>, @Req() req: Request) {
    const ip = clientIp(req);
    if (!(await this.turnstile.verify(body.turnstileToken, ip))) throw new BadRequestException({ error: "spam_check_failed" });
    const e = await this.service.create(body, ip);
    return { id: e.id };
  }
}

@Controller("admin/enquiries")
@UseGuards(AdminGuard)
@Roles("STAFF")
export class AdminEnquiriesController {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService) {}

  @Get()
  async list(@Query(new ZodPipe(listSchema)) q: z.infer<typeof listSchema>) {
    const where = { status: q.status, type: q.type, branch: q.branch };
    const take = 50;
    const [items, total] = await Promise.all([
      this.prisma.enquiry.findMany({ where, orderBy: { createdAt: "desc" }, take, skip: (q.page - 1) * take }),
      this.prisma.enquiry.count({ where }),
    ]);
    return { items, total, page: q.page, pages: Math.max(1, Math.ceil(total / take)) };
  }

  @Patch(":id")
  async update(@Param("id") id: string, @Body(new ZodPipe(updateSchema)) body: z.infer<typeof updateSchema>, @CurrentUser() s: Session) {
    const e = await this.prisma.enquiry.update({ where: { id }, data: body });
    await this.audit.record(s.sub, "enquiry.update", id, body);
    return e;
  }
}
