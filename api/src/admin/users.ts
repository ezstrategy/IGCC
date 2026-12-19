import { Body, Controller, ForbiddenException, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { z } from "zod";
import { PrismaService } from "../prisma.service";
import { AuditService } from "../common/audit.service";
import { ZodPipe } from "../common/util";
import { AdminGuard, CurrentUser, Roles } from "../auth/guards";
import { AuthService, type Session } from "../auth/auth.service";

const createSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  name: z.string().trim().min(1).max(120),
  role: z.enum(["ADMIN", "STAFF", "EDITOR"]),
  password: z.string().min(12).max(200),
});
const updateSchema = z.object({ role: z.enum(["ADMIN", "STAFF", "EDITOR"]).optional(), active: z.boolean().optional(), resetTwoFactor: z.boolean().optional() });
const pub = { id: true, email: true, name: true, role: true, active: true, totpEnabled: true, lastLoginAt: true, createdAt: true } as const;

@Controller("admin")
@UseGuards(AdminGuard)
@Roles("ADMIN")
export class AdminUsersController {
  constructor(private readonly prisma: PrismaService, private readonly auth: AuthService, private readonly audit: AuditService) {}

  @Get("users")
  list() {
    return this.prisma.adminUser.findMany({ select: pub, orderBy: { createdAt: "asc" } });
  }

  @Post("users")
  async create(@Body(new ZodPipe(createSchema)) body: z.infer<typeof createSchema>, @CurrentUser() s: Session) {
    const u = await this.prisma.adminUser.create({
      data: { email: body.email, name: body.name, role: body.role, passwordHash: await this.auth.hashPassword(body.password) },
      select: pub,
    });
    await this.audit.record(s.sub, "user.create", u.id, { role: u.role });
    return u;
  }

  @Patch("users/:id")
  async update(@Param("id") id: string, @Body(new ZodPipe(updateSchema)) body: z.infer<typeof updateSchema>, @CurrentUser() s: Session) {
    if (id === s.sub && (body.active === false || (body.role && body.role !== "ADMIN"))) throw new ForbiddenException({ error: "cannot_demote_self" });
    const u = await this.prisma.adminUser.update({
      where: { id },
      data: { role: body.role, active: body.active, ...(body.resetTwoFactor ? { totpEnabled: false, totpSecret: null } : {}) },
      select: pub,
    });
    await this.audit.record(s.sub, "user.update", id, body);
    return u;
  }

  @Get("audit")
  auditLog() {
    return this.prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 200, include: { user: { select: { email: true } } } });
  }
}
