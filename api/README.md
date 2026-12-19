# IGCC API

NestJS, Prisma 7 and PostgreSQL. Serves the website (enquiries, courses,
report verification) and the admin (admin.igcc.in).

| Route | Who | What |
| --- | --- | --- |
| `POST /enquiries` | public, Turnstile, 5 per 10 min per IP | General, admission or business enquiry; emails the chosen branch |
| `GET /courses` | public | Published courses with upcoming batches |
| `GET /verify/:number` | public, 20 per min per IP | Reads IGCC's certificate data **read-only**; 503 until configured |
| `POST /auth/login`, `/auth/2fa/*`, `GET /auth/me` | admin | Password (argon2id) + authenticator code; lockout after 5 failures |
| `/admin/enquiries` | Staff, Admin | List, filter, status, internal notes |
| `/admin/courses`, `/admin/batches` | Editor, Admin | Course details, fees, batches |
| `/admin/users`, `/admin/audit` | Admin | Users, roles, 2FA reset, audit log |

Security: session in an httpOnly cookie (8 h), 2FA required before any admin
data, `X-IGCC-Admin` header on every admin write (CSRF), CORS allow-list,
Helmet headers, rate limits, IPs and report numbers stored only as salted
hashes, every admin change in the audit log.

## Run locally

```bash
cp .env.example .env            # set DATABASE_URL, JWT_SECRET, HASH_SALT
npm install
npx prisma migrate deploy
npm run seed                    # the six programmes shown on the site
ADMIN_EMAIL=you@igcc.in ADMIN_PASSWORD='long passphrase' npm run create-admin
npm run dev                     # http://localhost:4000
npm test                        # needs a local igcc_test database
```

## Verification

Off (`VERIFY_SOURCE=none`) until IGCC's certificate database is connected.
Then `VERIFY_SOURCE=mysql` with a read-only MySQL user and one parameterised
`SELECT` in `VERIFY_SQL`; columns to show are mapped in `VERIFY_FIELDS`. The
API returns only what the database holds: a match, 404 for no match, or 503
when the database cannot be reached. It never invents a result.
