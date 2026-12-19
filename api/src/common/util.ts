import { BadRequestException, PipeTransform } from "@nestjs/common";
import { createHmac } from "node:crypto";
import type { Request } from "express";
import type { ZodType } from "zod";

/** Validates a body or query with a zod schema; 400 with field messages otherwise. */
export class ZodPipe<T> implements PipeTransform {
  constructor(private readonly schema: ZodType<T>) {}
  transform(value: unknown): T {
    const r = this.schema.safeParse(value);
    if (!r.success) {
      throw new BadRequestException({ error: "invalid", fields: r.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })) });
    }
    return r.data;
  }
}

/** One-way hash so logs can spot abuse without storing IPs or report numbers. */
export function hashValue(salt: string, value: string) {
  return createHmac("sha256", salt).update(value).digest("hex").slice(0, 32);
}

export function clientIp(req: Request) {
  return (req.headers["cf-connecting-ip"] as string) || req.ip || "";
}
