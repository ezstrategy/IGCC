import { CanActivate, ExecutionContext, ForbiddenException, Injectable, SetMetadata, UnauthorizedException, createParamDecorator } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import type { Request } from "express";
import { AuthService, type Session } from "./auth.service";
import type { Role } from "../generated/prisma/client";

export const SESSION_COOKIE = "igcc_admin";
export const ROLES = "roles";
export const ALLOW_SETUP = "allowSetup";
/** Restrict a route to these roles. ADMIN always passes. */
export const Roles = (...roles: Role[]) => SetMetadata(ROLES, roles);
/** Let a session that has not finished 2FA setup reach this route. */
export const AllowSetup = () => SetMetadata(ALLOW_SETUP, true);
export const CurrentUser = createParamDecorator((_: unknown, ctx: ExecutionContext) => ctx.switchToHttp().getRequest<Request & { session?: Session }>().session);

/**
 * Admin routes: a valid session cookie, 2FA completed, the right role, and on
 * state-changing requests the X-IGCC-Admin header (a CSRF guard: other sites cannot
 * send custom headers cross-origin without passing CORS).
 */
@Injectable()
export class AdminGuard implements CanActivate {
  constructor(private readonly auth: AuthService, private readonly reflector: Reflector) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const req = ctx.switchToHttp().getRequest<Request & { session?: Session }>();
    const token = req.cookies?.[SESSION_COOKIE];
    if (!token) throw new UnauthorizedException({ error: "not_signed_in" });
    // Re-read the account on every request, so deactivating a user, changing their role or
    // resetting their 2FA takes effect at once instead of when the 8-hour session ends.
    const session = await this.auth.currentSession(this.auth.verifyToken(token));
    if (req.method !== "GET" && req.headers["x-igcc-admin"] !== "1") throw new ForbiddenException({ error: "missing_header" });
    const allowSetup = this.reflector.getAllAndOverride<boolean>(ALLOW_SETUP, [ctx.getHandler(), ctx.getClass()]);
    if (session.setup && !allowSetup) throw new ForbiddenException({ error: "2fa_setup_required" });
    const roles = this.reflector.getAllAndOverride<Role[]>(ROLES, [ctx.getHandler(), ctx.getClass()]);
    if (roles && session.role !== "ADMIN" && !roles.includes(session.role)) throw new ForbiddenException({ error: "forbidden" });
    req.session = session;
    return true;
  }
}
