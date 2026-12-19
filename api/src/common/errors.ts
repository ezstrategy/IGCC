import { ArgumentsHost, Catch, ExceptionFilter, HttpException, Logger } from "@nestjs/common";
import type { Response } from "express";

/** Turns Prisma "record not found" and unique-constraint errors into 404 and 409; hides internals otherwise. */
@Catch()
export class ErrorFilter implements ExceptionFilter {
  private readonly log = new Logger("Error");
  catch(err: unknown, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse<Response>();
    if (err instanceof HttpException) {
      const body = err.getResponse();
      res.status(err.getStatus()).json(typeof body === "string" ? { error: body } : body);
      return;
    }
    const code = (err as { code?: string })?.code;
    if (code === "P2025") return void res.status(404).json({ error: "not_found" });
    if (code === "P2002") return void res.status(409).json({ error: "already_exists" });
    this.log.error(err instanceof Error ? err.stack : String(err));
    res.status(500).json({ error: "server_error" });
  }
}
