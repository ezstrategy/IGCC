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

/**
 * The visitor's IP. In production the API is only reachable through Caddy, which works out
 * the real address from Cloudflare's CF-Connecting-IP (trusted only from Cloudflare's own
 * ranges, see deploy/Caddyfile) and passes it on as X-Real-IP. Any X-Real-IP or
 * CF-Connecting-IP sent by the visitor is overwritten there, so it cannot be spoofed.
 */
export function clientIp(req: Pick<Request, "headers" | "ip">) {
  const real = req.headers["x-real-ip"];
  return (typeof real === "string" && real.trim()) || req.ip || "";
}
