import { Inject, Injectable, Logger } from "@nestjs/common";
import nodemailer, { type Transporter } from "nodemailer";
import { CONFIG, type Config } from "../config";

/** Sends notification emails over SMTP (Zoho Mail for igcc.in). Logs instead when SMTP is not configured. */
@Injectable()
export class MailService {
  private readonly log = new Logger(MailService.name);
  private readonly transport: Transporter | null;
  constructor(@Inject(CONFIG) private readonly config: Config) {
    this.transport = config.SMTP_URL ? nodemailer.createTransport(config.SMTP_URL) : null;
  }

  async send(to: string, subject: string, text: string) {
    if (!this.transport || !this.config.MAIL_FROM) {
      this.log.log(`Email not sent (SMTP not configured): "${subject}" to ${to}`);
      return false;
    }
    try {
      await this.transport.sendMail({ from: this.config.MAIL_FROM, to, subject, text });
      return true;
    } catch (e) {
      this.log.error(`Email to ${to} failed: ${String(e)}`);
      return false;
    }
  }
}
