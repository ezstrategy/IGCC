# IGCC 2.0: deployment and cutover plan

Nothing here has been run against the live site. Every step that touches
production (DNS, the current server, the certificate database) needs IGCC's
go-ahead at the time, and the current www.igcc.in stays untouched and ready
to switch back to until the new site passes acceptance.

## 0. Before anything (IGCC)

- [ ] Turn off `APP_DEBUG` on the current server (Phase 1 audit, critical), and
      work through deploy/SECURITY.md (server, Cloudflare, email DNS, SEO).
- [ ] Share the current site's source and database schema (read-only), so the
      verification query can be written. Known so far: report QR codes open
      `igcc.in/certificate/{report number}` (the new site redirects these to
      `/verify?report=…`); current reports are in `certificates`, older
      6-digit reports in `old_certificate`, looked up by `summary_no`.
- [ ] Confirm content still marked "IGCC to supply": branch hours and map
      links, course durations, fees, eligibility and batches (entered in the
      admin), certification process and turnaround, About story, privacy and
      terms text.
- [ ] Create: a Cloudflare Turnstile site key, a Zoho mailbox or app password
      for `no-reply@igcc.in`, and the branch inboxes for enquiry emails.

## 1. Staging (new server, no effect on the live site)

1. Chosen server: the existing Lightsail "igcc-one" (8 GB), shared with
   courses.igcc.in and IGCC ONE. Follow deploy/IGCC-ONE-SERVER.md for that
   setup; the steps below are for a server of its own. Never use the current
   www.igcc.in server (Server1).
2. `git clone` this repository, `cp deploy/.env.example deploy/.env`, fill in
   secrets (`openssl rand -hex 32` for JWT_SECRET and HASH_SALT).
3. In `deploy/Caddyfile`, use staging hostnames (staging.igcc.in,
   api-staging.igcc.in, admin-staging.igcc.in) and add those DNS records in
   Cloudflare, proxied.
4. `docker compose -f deploy/docker-compose.yml --env-file deploy/.env up -d --build`
5. `docker compose -f deploy/docker-compose.yml exec api npx prisma migrate deploy`
6. `docker compose -f deploy/docker-compose.yml exec -e ADMIN_EMAIL=... -e ADMIN_PASSWORD=... api node dist/cli/create-admin.js`
7. Sign in at the admin, set up 2FA, enter course details and batches.
8. Install the nightly backup: `deploy/backup.sh` in cron, and copy backups off the server.

## 2. Connect verification (read-only)

1. On the certificate database (MySQL, current server), create a user with
   `SELECT` on `certificates` and `old_certificate` only, reachable from the
   new server's IP.
2. Set `VERIFY_SOURCE=mysql`, `VERIFY_MYSQL_URL`, `VERIFY_SQL`, `VERIFY_FIELDS`
   and `VERIFY_DATE_COLUMN` from the real schema. `VERIFY_SQL` is one SELECT;
   every `?` receives the report number, so both tables can be searched with a
   `UNION ALL` that selects the same column aliases from each, for example
   `SELECT … FROM certificates WHERE <number column> = ? UNION ALL SELECT … FROM old_certificate WHERE summary_no = ? LIMIT 1`.
3. Test old QR links: `https://<staging>/certificate/<number>` for a current
   and a 6-digit report must open the result.
4. Test with real report numbers supplied by IGCC: found, not found, and a
   number with a different case or spacing. Compare every field with the
   printed report.
5. Only then set `VERIFY_ENABLED=true` and rebuild `web`.

## 3. Acceptance (IGCC signs off)

- `cd api && npm test` (API) and `cd web && node tests/e2e.mjs` against staging
  (pages on phone and desktop, accessibility, redirects, enquiries, admin).
- Real report numbers verify correctly; QR codes printed on existing reports
  open the right result.
- Enquiry emails reach each branch.
- Every "IGCC to supply" item is resolved (build with
  `NEXT_PUBLIC_SHOW_CONTENT_NOTES=false` shows none missing).

## 4. Cutover (needs IGCC's go-ahead on the day)

1. Lower the TTL of www, igcc.in, api and admin records in Cloudflare a day ahead.
2. Add every old URL that must keep working to `web/next.config.ts`
   redirects, above all the report QR code URL format.
3. Switch Caddy to the production hostnames, set `ALLOW_INDEXING=true`, rebuild.
4. In Cloudflare, point www.igcc.in and igcc.in at the new server. Keep the
   old server running, unchanged.
5. Check: home, verify with a real number, an enquiry, admin sign-in.
6. Submit the sitemap in Google Search Console and watch for 404s for two weeks.

## Rollback

Point the Cloudflare records back to the old server. Nothing on the old
server or its database was changed, so it works as before. Enquiries received
on the new site stay in its database and can be exported from the admin.
