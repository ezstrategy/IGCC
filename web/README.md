# IGCC 2.0 website (`web/`)

The new public website for the International Gemological Certification Centre.
Phase 2 of the IGCC 2.0 rebuild: design system and homepage.

This folder is separate from everything else in this repository. It does not
touch the Instagram poster at the repo root, the live site at www.igcc.in,
any server, or DNS.

## Stack

- Next.js 16 (App Router, TypeScript strict)
- Tailwind CSS 4 (tokens in `src/app/globals.css`)
- Motion (Framer Motion) for reveal and draw animations, all respecting `prefers-reduced-motion`
- Fonts via `next/font`: Newsreader (display), Inter Tight (UI/body), JetBrains Mono (report numbers)

## Run it

```bash
cd web
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
```

Pages so far:

- `/` homepage
- `/design-system` living reference for tokens and components (not indexed)

## Environment

Copy `.env.example` to `.env.local`. Nothing secret is needed yet.

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SHOW_CONTENT_NOTES` | shown | Set `false` to hide the "IGCC to supply" markers |
| `NEXT_PUBLIC_VERIFY_API_ENABLED` | off | Leave off until the Phase 5 verification integration exists |
| `NEXT_PUBLIC_ALLOW_INDEXING` | off | Only `true` on the final production deployment |
| `NEXT_PUBLIC_SITE_URL` | https://www.igcc.in | Canonical base URL for metadata |

## Folder structure

```
web/
  docs/DESIGN_SYSTEM.md        rules for colour, type, spacing, components, content
  public/brand/                official IGCC logo files, unmodified copies of ../assets
  src/app/                     routes (layout, homepage, design-system)
  src/components/ui/           design-system primitives (Button, Field, Logo, Pending, ...)
  src/components/layout/       header with mega menu and mobile nav, footer
  src/components/home/         homepage sections
  src/content/site.ts          navigation, services, programmes, branches (CMS stand-in)
```

## Content honesty rules

No invented statistics, dates, testimonials, accreditations, addresses or
prices. Anything IGCC has not confirmed is wrapped in `<Pending>` and shows as
a dashed "IGCC to supply" note. Photography in `public/images/` was supplied by IGCC (AI-enhanced versions of
its own photos, plus a few AI-generated macro shots). Crops exclude distorted
logo marks, invented report documents, other labs' branding and watermarks.
Only the real IGCC logo may appear in a photo (as on the wall in `lab-dark.webp`);
`diamond-dish*.webp` are cropped to remove a non-official logo, and the branch map
image was not used because it shows Mumbai, which is not operating.
Enquiry forms never claim to send: until `NEXT_PUBLIC_ENQUIRY_API_ENABLED=true`
they say nothing was sent and show the branch phone numbers.
Empty slots use `<MediaSlot>` with a brief for the photograph needed. Report verification never
shows a simulated result.

## Admin, API and tests (Phases 4 to 6)

- `/admin` is the admin app (served at admin.igcc.in): enquiries, courses and
  batches, users. It talks to the API in `../api` and needs `NEXT_PUBLIC_API_URL`.
- Forms post to the API only when `NEXT_PUBLIC_ENQUIRY_API_ENABLED=true`;
  verification asks the API only when `NEXT_PUBLIC_VERIFY_API_ENABLED=true`.
- `node tests/e2e.mjs` checks every page on phone and desktop (overflow, axe
  WCAG 2.2 AA, script errors), redirects, the enquiry flow and the admin.
  `E2E_SKIP_API=1` checks the public pages only.
- Deployment: see `../deploy/CUTOVER.md`.
