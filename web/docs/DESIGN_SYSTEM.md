# IGCC 2.0 design system

Living reference: run the site and open `/design-system`.
Tokens: `src/app/globals.css`. Components: `src/components/ui/`.

## Direction

A premium international gemological institution: calm, exact, editorial.
Large serif headlines, generous white space, hairline rules, near-square
corners. Lists and rules instead of stacks of cards. Motion is quiet: a fade-up
on entry, a line drawing in the hero, nothing that loops or decorates.

## Logo

- Use only the supplied files in `public/brand/` (copied unchanged from `/assets`).
- Navy logo on white or light grounds, white logo on navy or black grounds.
- Minimum on-screen height 32px. Clear space at least the height of the "I".
- Never redraw, recolour, outline, stretch, rotate, crop or add effects.
- The facet diagram in the hero is an illustration of a round brilliant, not the logo emblem.

## Colour

Brand colours only: navy, white, black, with ice blue as a supporting accent.
Tailwind's default palette is removed in `globals.css`, so an off-brand class
such as `bg-amber-500` does not exist.

| Token | Hex | Use |
| --- | --- | --- |
| `navy-900` | #0D3559 | Primary brand colour, buttons, headings on light |
| `navy-950` | #071F36 | Deep surfaces, footer, verification band |
| `ink` | #0A0A0A | Brand black, B2B band, error text |
| `white` | #FFFFFF | Primary ground |
| `ice-400` | #ADECFE | Accent: eyebrows and focus rings on dark grounds |
| `ice-50`/`100` | #F3FCFF / #E6F9FF | Tinted section grounds |
| `navy-50`…`300` | | Light grounds, rules, borders |
| `muted` | #4A6580 | Secondary body text on white (passes WCAG AA) |

Rules: no gold, champagne, bronze or other hues. No decorative gradients.
Ice blue is never used for text on white (contrast too low). Errors use ink,
an icon and wording, not red.

## Typography

| Role | Font | Notes |
| --- | --- | --- |
| Display | Newsreader | `text-display-1`…`4`, fluid with `clamp()` |
| UI and body | Inter Tight | 16px / 1.6 body, `text-lead` for intros |
| Data | JetBrains Mono | Report numbers, indices, technical labels |
| Eyebrow | Inter Tight 600, 12px, 0.18em tracking, caps | Echoes the logo's spaced lettering |

## Spacing and layout

- 4px base unit (Tailwind spacing).
- `container-site`: 1376px max width, fluid gutter 20 to 56px.
- `py-section` 80 to 160px, `py-section-sm` 56 to 96px.
- 12-column grid at `lg` and above, single column below `md`.
- Breakpoints: sm 640, md 768, lg 1024, xl 1280, 2xl 1536.

## Components

| Component | File | Notes |
| --- | --- | --- |
| Button, ButtonLink, TextLink | `ui/Button.tsx` | primary, secondary, ghost, inverse, inverse-outline; md 44px, lg 56px |
| Field, Input, Select, Textarea, Checkbox | `ui/Field.tsx` | Visible labels, optional marked, errors announced |
| Eyebrow | `ui/Eyebrow.tsx` | Section label with optional index |
| Logo | `ui/Logo.tsx` | Only supplied variants |
| Pending | `ui/Pending.tsx` | Marks content IGCC must supply |
| MediaSlot | `ui/MediaSlot.tsx` | Image placeholder with a photography brief |
| Reveal | `ui/Reveal.tsx` | Fade-up on entry, off with reduced motion |
| SiteHeader | `layout/SiteHeader.tsx` | Utility bar, mega menu, full-screen mobile nav, Esc closes |
| SiteFooter | `layout/SiteFooter.tsx` | Navigation, branches, legal |
| VerifyForm | `home/VerifyForm.tsx` | Validates input; never simulates a result |

## Accessibility

- Skip link, landmarks, one `h1` per page, labelled sections.
- Visible focus: navy ring on light, ice ring on dark.
- Touch targets at least 44px.
- All animation disabled by `prefers-reduced-motion`.

## Content rules

- Never invent statistics, founding dates, testimonials, accreditations, prices or addresses.
- Wrap anything unconfirmed in `<Pending>`. Launch acceptance: zero `Pending` in production.
- Photography must be IGCC's own. Until supplied, use `<MediaSlot brief="...">`.
