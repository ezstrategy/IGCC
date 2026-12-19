# IGCC 2.0: security and SEO launch checklist

What is already built into the code, and what has to be set on the server,
in Cloudflare and in DNS before and at launch. Nothing here has been applied
to the live www.igcc.in, its server or its DNS.

## Built into the code

Website (web/)
- Security headers on every page: Content-Security-Policy (only this site, the
  API and Cloudflare Turnstile), HSTS, X-Frame-Options DENY, nosniff,
  Referrer-Policy, Permissions-Policy, no X-Powered-By.
- Admin pages send `noindex` and `no-store`.
- robots.txt blocks all crawlers until `NEXT_PUBLIC_ALLOW_INDEXING=true`, then
  keeps /admin, /design-system and per-report verification URLs out of search.
- sitemap.xml, canonical URLs on every public page, share image, Organization
  structured data with the two confirmed branches.

API (api/)
- Admin sign-in: argon2id passwords, authenticator-app code required, a used
  code cannot be replayed, 5 failures lock the account for 15 minutes, the
  same error for unknown email and wrong password.
- Sessions: httpOnly, Secure, SameSite=Lax cookie, 8 hours; the account is
  re-checked on every request, so deactivating a user, changing their role
  or resetting their 2FA takes effect at once.
- Writes need the X-IGCC-Admin header (CSRF guard) and pass CORS for
  www/admin only. Roles: ADMIN, STAFF, EDITOR.
- Rate limits per visitor IP (Caddy passes the real IP from Cloudflare only):
  login 10/min, verify 20/min, enquiries 5 per 10 min, everything 120/min.
- Enquiries: Turnstile required in production, strict validation, no line
  breaks in single-line fields, IPs stored only as salted hashes.
- Verification reads the certificate database with a read-only user and one
  parameterised SELECT. It cannot change certificate records.
- Dependencies: `npm audit` clean for web and api on 2026-12-19.

## Server (new VPS)

- [ ] Firewall: allow 80 and 443 only from Cloudflare's IP ranges
      (https://www.cloudflare.com/ips/), SSH only from known IPs, deny the rest.
      Without this, the origin can be reached directly, bypassing Cloudflare's WAF.
- [ ] SSH: keys only (`PasswordAuthentication no`, `PermitRootLogin no`).
- [ ] Automatic security updates (`unattended-upgrades`).
- [ ] Postgres and the API are not published on any port (already so in
      docker-compose.yml); keep it that way.
- [ ] Secrets only in `deploy/.env` (chmod 600), never committed. Generate
      JWT_SECRET and HASH_SALT with `openssl rand -hex 32`.
- [ ] Nightly `deploy/backup.sh`, copied off the server, and one test restore.

## Cloudflare

- [ ] SSL/TLS: Full (strict); Always Use HTTPS on; minimum TLS 1.2.
- [ ] WAF managed rules on; Bot Fight Mode on.
- [ ] Rate limiting rule as a second layer: `api.igcc.in/auth/*` and
      `api.igcc.in/verify/*`.
- [ ] Turnstile site key for www.igcc.in (and staging).
- [ ] Every web record proxied (orange cloud). `courses.igcc.in` is currently
      DNS-only and exposes its AWS server IP: proxy it or retire it at launch
      (the new site's /school replaces it).

## Email DNS (Zoho Mail)

- [ ] SPF: one TXT record on igcc.in with Zoho's include (from the Zoho admin
      console) and `~all`.
- [ ] DKIM: enable in Zoho and add its TXT record.
- [ ] DMARC (missing today): TXT `_dmarc.igcc.in` =
      `v=DMARC1; p=none; rua=mailto:dmarc@igcc.in` for 2 to 4 weeks, then
      `p=quarantine` once reports show only Zoho and the site's mailer.

## Current www.igcc.in (until cutover)

IGCC's decision (2026-12-19): no changes on the old server while it runs the
business. APP_DEBUG was already turned off there. Everything else waits for
the new server:

- [ ] At cutover, give the new server fresh secrets of its own, never copied
      from the old `.env`: database passwords, JWT_SECRET, HASH_SALT, mail
      password, and a new AWS access key if S3 is still used.
- [ ] Once the old site is switched off, delete its AWS S3 access key in IAM
      (it was exposed while debug mode was on, and a copy sits in the local
      "igcc old backup" folder), and change the old database and mail passwords.
- [ ] Until then: strong unique passwords for every old admin (/login) account.

## SEO at launch

- [ ] Build with `NEXT_PUBLIC_ALLOW_INDEXING=true` only for production.
- [ ] Confirm old URLs redirect (next.config.ts); add any others found in
      Google Search Console's "Pages" report for the old site.
- [ ] Google Search Console and Bing Webmaster Tools: verify igcc.in (DNS TXT),
      submit https://www.igcc.in/sitemap.xml.
- [ ] Google Business Profile for Calicut and Thrissur with the same name,
      address and phone as the Contact page.
- [ ] After launch: check Core Web Vitals in Search Console and PageSpeed Insights.
