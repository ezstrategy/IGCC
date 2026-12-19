import { Inject, Injectable, Logger } from "@nestjs/common";
import { CONFIG, type Config } from "../config";

/** Cloudflare Turnstile check for public forms. Skipped only when no secret is configured (development). */
@Injectable()
export class TurnstileService {
  private readonly log = new Logger(TurnstileService.name);
  constructor(@Inject(CONFIG) private readonly config: Config) {}

  async verify(token: string | undefined, ip: string): Promise<boolean> {
    if (!this.config.TURNSTILE_SECRET) return true;
    if (!token) return false;
    try {
      const body = new URLSearchParams({ secret: this.config.TURNSTILE_SECRET, response: token, remoteip: ip });
      const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body, signal: AbortSignal.timeout(5000) });
      const data = (await res.json()) as { success?: boolean };
      return data.success === true;
    } catch (e) {
      this.log.warn(`Turnstile check failed: ${String(e)}`);
      return false;
    }
  }
}
