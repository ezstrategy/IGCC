import { Body, Controller, Get, HttpCode, Inject, Post, Res, UseGuards } from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import type { Response } from "express";
import { z } from "zod";
import { CONFIG, type Config } from "../config";
import { ZodPipe } from "../common/util";
import { AuthService, SESSION_HOURS, type Session } from "./auth.service";
import { AdminGuard, AllowSetup, CurrentUser, SESSION_COOKIE } from "./guards";

const loginSchema = z.object({ email: z.string().email().max(200), password: z.string().min(1).max(200), code: z.string().max(10).optional() });
const codeSchema = z.object({ code: z.string().min(6).max(10) });

@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService, @Inject(CONFIG) private readonly config: Config) {}

  private setCookie(res: Response, token: string) {
    res.cookie(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: this.config.NODE_ENV === "production",
      sameSite: "lax",
      domain: this.config.COOKIE_DOMAIN || undefined,
      maxAge: SESSION_HOURS * 3600_000,
      path: "/",
    });
  }

  @Post("login")
  @HttpCode(200)
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  async login(@Body(new ZodPipe(loginSchema)) body: z.infer<typeof loginSchema>, @Res({ passthrough: true }) res: Response) {
    const token = await this.auth.login(body.email, body.password, body.code);
    this.setCookie(res, token);
    const s = this.auth.verifyToken(token);
    return { email: s.email, role: s.role, setupRequired: s.setup };
  }

  @Post("logout")
  @HttpCode(200)
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(SESSION_COOKIE, { domain: this.config.COOKIE_DOMAIN || undefined, path: "/" });
    return { ok: true };
  }

  @Get("me")
  @UseGuards(AdminGuard)
  @AllowSetup()
  me(@CurrentUser() s: Session) {
    return { email: s.email, role: s.role, setupRequired: s.setup };
  }

  @Post("2fa/setup")
  @HttpCode(200)
  @UseGuards(AdminGuard)
  @AllowSetup()
  setup(@CurrentUser() s: Session) {
    return this.auth.startTwoFactor(s.sub);
  }

  @Post("2fa/enable")
  @HttpCode(200)
  @UseGuards(AdminGuard)
  @AllowSetup()
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  async enable(@CurrentUser() s: Session, @Body(new ZodPipe(codeSchema)) body: z.infer<typeof codeSchema>, @Res({ passthrough: true }) res: Response) {
    this.setCookie(res, await this.auth.enableTwoFactor(s.sub, body.code));
    return { ok: true };
  }
}
