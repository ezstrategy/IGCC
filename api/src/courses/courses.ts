import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { z } from "zod";
import { PrismaService } from "../prisma.service";
import { AuditService } from "../common/audit.service";
import { ZodPipe } from "../common/util";
import { AdminGuard, CurrentUser, Roles } from "../auth/guards";
import type { Session } from "../auth/auth.service";
import { BRANCHES } from "../enquiries/enquiries";

const opt = z.string().trim().max(200).nullable().optional();
const courseSchema = z.object({
  slug: z.string().trim().regex(/^[a-z0-9-]{2,60}$/),
  name: z.string().trim().min(1).max(120),
  summary: z.string().trim().min(1).max(300),
  learn: z.array(z.string().trim().min(1).max(160)).max(12).default([]),
  duration: opt,
  fee: opt,
  eligibility: opt,
  published: z.boolean().default(false),
  sortOrder: z.number().int().default(0),
});
const batchSchema = z.object({
  courseId: z.string().min(1),
  branch: z.enum(BRANCHES),
  startDate: z.coerce.date(),
  seats: z.number().int().min(1).max(500).nullable().optional(),
  status: z.enum(["OPEN", "FULL", "CLOSED"]).default("OPEN"),
});

/** Public: published courses with batches that start today or later and are not closed. */
@Controller("courses")
export class CoursesController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async list() {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    const courses = await this.prisma.course.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      include: { batches: { where: { startDate: { gte: today }, status: { not: "CLOSED" } }, orderBy: { startDate: "asc" } } },
    });
    return courses.map((c) => ({
      slug: c.slug,
      name: c.name,
      summary: c.summary,
      learn: c.learn,
      duration: c.duration,
      fee: c.fee,
      eligibility: c.eligibility,
      batches: c.batches.map((b) => ({ id: b.id, branch: b.branch, startDate: b.startDate.toISOString(), seats: b.seats, status: b.status })),
    }));
  }
}

@Controller("admin")
@UseGuards(AdminGuard)
@Roles("EDITOR")
export class AdminCoursesController {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService) {}

  @Get("courses")
  list() {
    return this.prisma.course.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }], include: { batches: { orderBy: { startDate: "asc" } } } });
  }

  @Post("courses")
  async create(@Body(new ZodPipe(courseSchema)) body: z.infer<typeof courseSchema>, @CurrentUser() s: Session) {
    const c = await this.prisma.course.create({ data: body });
    await this.audit.record(s.sub, "course.create", c.id);
    return c;
  }

  @Patch("courses/:id")
  async update(@Param("id") id: string, @Body(new ZodPipe(courseSchema.partial())) body: Partial<z.infer<typeof courseSchema>>, @CurrentUser() s: Session) {
    const c = await this.prisma.course.update({ where: { id }, data: body });
    await this.audit.record(s.sub, "course.update", id, body);
    return c;
  }

  @Delete("courses/:id")
  @HttpCode(204)
  async remove(@Param("id") id: string, @CurrentUser() s: Session) {
    await this.prisma.course.delete({ where: { id } });
    await this.audit.record(s.sub, "course.delete", id);
  }

  @Post("batches")
  async createBatch(@Body(new ZodPipe(batchSchema)) body: z.infer<typeof batchSchema>, @CurrentUser() s: Session) {
    const b = await this.prisma.batch.create({ data: body });
    await this.audit.record(s.sub, "batch.create", b.id);
    return b;
  }

  @Patch("batches/:id")
  async updateBatch(@Param("id") id: string, @Body(new ZodPipe(batchSchema.partial())) body: Partial<z.infer<typeof batchSchema>>, @CurrentUser() s: Session) {
    const b = await this.prisma.batch.update({ where: { id }, data: body });
    await this.audit.record(s.sub, "batch.update", id);
    return b;
  }

  @Delete("batches/:id")
  @HttpCode(204)
  async removeBatch(@Param("id") id: string, @CurrentUser() s: Session) {
    await this.prisma.batch.delete({ where: { id } });
    await this.audit.record(s.sub, "batch.delete", id);
  }
}
