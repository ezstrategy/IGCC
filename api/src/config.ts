import { z } from "zod";

/** All configuration comes from environment variables. See .env.example. */
const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string().min(1),
  /** Secret for signing admin session tokens. At least 32 characters in production. */
  JWT_SECRET: z.string().min(16),
  /** Secret mixed into IP and report-number hashes, so logs hold no raw personal data. */
  HASH_SALT: z.string().min(16),
  /** Comma-separated origins allowed to call the API from a browser. */
  CORS_ORIGINS: z.string().default("http://localhost:3000"),
  /** Cookie domain for the admin session, e.g. ".igcc.in". Empty for localhost. */
  COOKIE_DOMAIN: z.string().default(""),
  TURNSTILE_SECRET: z.string().default(""),
  SMTP_URL: z.string().default(""),
  MAIL_FROM: z.string().default(""),
  /** Where new enquiries are emailed, per branch: {"Kozhikode":"a@igcc.in","Thrissur":"b@igcc.in"} */
  ENQUIRY_NOTIFY: z.string().default("{}"),
  /** Report verification source: "none" until IGCC's certificate data is connected, or "mysql". */
  VERIFY_SOURCE: z.enum(["none", "mysql"]).default("none"),
  VERIFY_MYSQL_URL: z.string().default(""),
  /** Parameterised SELECT with one "?" for the report number, run with a read-only database user. */
  VERIFY_SQL: z.string().default(""),
  /** JSON map of result column to label shown to the visitor, e.g. {"shape":"Shape","carat":"Weight (ct)"} */
  VERIFY_FIELDS: z.string().default("{}"),
  VERIFY_NUMBER_COLUMN: z.string().default("unique_id"),
  VERIFY_DATE_COLUMN: z.string().default(""),
});

export type Config = z.infer<typeof schema>;

export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  const c = schema.parse(env);
  if (c.NODE_ENV === "production") {
    if (c.JWT_SECRET.length < 32) throw new Error("JWT_SECRET must be at least 32 characters in production");
    if (!c.TURNSTILE_SECRET) throw new Error("TURNSTILE_SECRET is required in production");
  }
  return c;
}

export const CONFIG = Symbol("CONFIG");
