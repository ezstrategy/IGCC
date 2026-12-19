import { ForbiddenException, Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { generateSecret, generateURI, verifySync } from "otplib";
import { CONFIG, type Config } from "../config";
import { PrismaService } from "../prisma.service";
import { AuditService } from "../common/audit.service";
import type { Role } from "../generated/prisma/client";

export type Session = { sub: string; role: Role; email: string; /** true until 2FA has been set up */ setup: boolean };

const MAX_FAILED = 5;
const LOCK_MINUTES = 15;
export const SESSION_HOURS = 8;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    @Inject(CONFIG) private readonly config: Config,
  ) {}

  hashPassword(password: string) {
    return argon2.hash(password, { type: argon2.argon2id });
  }

  /**
   * Password plus, once enabled, a 6-digit authenticator code. Five failures lock the account for 15 minutes.
   * The same error is returned for unknown email, wrong password and wrong code.
   */
  async login(email: string, password: string, code: string | undefined): Promise<string> {
    const user = await this.prisma.adminUser.findUnique({ where: { email: email.toLowerCase() } });
    const fail = new UnauthorizedException({ error: "invalid_credentials" });
    if (!user || !user.active) {
      await argon2.hash(password); // keep timing similar for unknown users
      throw fail;
    }
    if (user.lockedUntil && user.lockedUntil > new Date()) throw new ForbiddenException({ error: "locked", until: user.lockedUntil });

    const passwordOk = await argon2.verify(user.passwordHash, password);
    const codeOk = !user.totpEnabled || (!!code && !!user.totpSecret && this.checkCode(user.totpSecret, code, user.id));
    if (!passwordOk || !codeOk) {
      const failed = user.failedLogins + 1;
      await this.prisma.adminUser.update({
        where: { id: user.id },
        data: { failedLogins: failed >= MAX_FAILED ? 0 : failed, lockedUntil: failed >= MAX_FAILED ? new Date(Date.now() + LOCK_MINUTES * 60_000) : null },
      });
      await this.audit.record(user.id, "login.failed");
      if (passwordOk && user.totpEnabled && !code) throw new UnauthorizedException({ error: "code_required" });
      throw fail;
    }
    await this.prisma.adminUser.update({ where: { id: user.id }, data: { failedLogins: 0, lockedUntil: null, lastLoginAt: new Date() } });
    await this.audit.record(user.id, "login");
    return this.sign({ sub: user.id, role: user.role, email: user.email, setup: !user.totpEnabled });
  }

  sign(s: Session) {
    return jwt.sign(s, this.config.JWT_SECRET, { expiresIn: `${SESSION_HOURS}h`, issuer: "igcc-api" });
  }

  verifyToken(token: string): Session {
    try {
      const p = jwt.verify(token, this.config.JWT_SECRET, { issuer: "igcc-api" }) as Session;
      return { sub: p.sub, role: p.role, email: p.email, setup: p.setup };
    } catch {
      throw new UnauthorizedException({ error: "session_expired" });
    }
  }

  /** The session as the database says it is now; throws if the account was deactivated or its 2FA was reset. */
  async currentSession(s: Session): Promise<Session> {
    const user = await this.prisma.adminUser.findUnique({ where: { id: s.sub }, select: { active: true, role: true, email: true, totpEnabled: true } });
    if (!user || !user.active) throw new UnauthorizedException({ error: "session_expired" });
    // A full session issued before 2FA was reset must not keep working without it.
    if (!s.setup && !user.totpEnabled) throw new UnauthorizedException({ error: "session_expired" });
    return { sub: s.sub, role: user.role, email: user.email, setup: !user.totpEnabled };
  }

  /** Codes already accepted, so a code seen by someone else cannot be replayed within its time window. */
  private readonly usedCodes = new Map<string, number>();

  checkCode(secret: string, code: string, userId: string) {
    const token = code.replace(/\s/g, "");
    const key = `${userId}:${token}`;
    const now = Date.now();
    for (const [k, expires] of this.usedCodes) if (expires < now) this.usedCodes.delete(k);
    if (this.usedCodes.has(key)) return false;
    try {
      const ok = verifySync({ secret, token, epochTolerance: 30 }).valid;
      if (ok) this.usedCodes.set(key, now + 2 * 60_000);
      return ok;
    } catch {
      return false;
    }
  }

  /** Starts 2FA setup: stores a new secret (not yet active) and returns the otpauth URI for the authenticator app. */
  async startTwoFactor(userId: string) {
    const user = await this.prisma.adminUser.findUniqueOrThrow({ where: { id: userId } });
    if (user.totpEnabled) throw new ForbiddenException({ error: "already_enabled" });
    const secret = generateSecret();
    await this.prisma.adminUser.update({ where: { id: userId }, data: { totpSecret: secret } });
    return { secret, uri: generateURI({ issuer: "IGCC Admin", label: user.email, secret }) };
  }

  async enableTwoFactor(userId: string, code: string) {
    const user = await this.prisma.adminUser.findUniqueOrThrow({ where: { id: userId } });
    if (!user.totpSecret || !this.checkCode(user.totpSecret, code, user.id)) throw new UnauthorizedException({ error: "invalid_code" });
    await this.prisma.adminUser.update({ where: { id: userId }, data: { totpEnabled: true } });
    await this.audit.record(userId, "2fa.enabled");
    return this.sign({ sub: user.id, role: user.role, email: user.email, setup: false });
  }
}
