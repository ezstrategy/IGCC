import type { Metadata } from "next";
import { Button, ButtonLink, TextLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Checkbox, Field, Input, Select, Textarea } from "@/components/ui/Field";
import { Logo } from "@/components/ui/Logo";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { Pending } from "@/components/ui/Pending";
import { VerifyForm } from "@/components/home/VerifyForm";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const palette: { group: string; swatches: { name: string; hex: string; note?: string; dark?: boolean }[] }[] = [
  {
    group: "Brand",
    swatches: [
      { name: "navy-900", hex: "#0D3559", note: "Primary. Logo navy.", dark: true },
      { name: "navy-950", hex: "#071F36", note: "Deep surfaces, footer.", dark: true },
      { name: "ink", hex: "#0A0A0A", note: "Brand black.", dark: true },
      { name: "white", hex: "#FFFFFF", note: "Primary ground." },
      { name: "ice-400", hex: "#ADECFE", note: "Accent. On dark only for text." },
      { name: "navy-300", hex: "#B9CBDD", note: "Secondary text on dark." },
    ],
  },
  {
    group: "Navy scale",
    swatches: [
      { name: "50", hex: "#F4F7FA" },
      { name: "100", hex: "#E8EEF4" },
      { name: "200", hex: "#D3DFEA" },
      { name: "300", hex: "#B9CBDD" },
      { name: "400", hex: "#8EA9C3" },
      { name: "500", hex: "#5F82A4", dark: true },
      { name: "600", hex: "#3A6189", dark: true },
      { name: "700", hex: "#1F4A73", dark: true },
      { name: "800", hex: "#143E66", dark: true },
      { name: "900", hex: "#0D3559", dark: true },
      { name: "950", hex: "#071F36", dark: true },
    ],
  },
  {
    group: "Ice scale",
    swatches: [
      { name: "50", hex: "#F3FCFF" },
      { name: "100", hex: "#E6F9FF" },
      { name: "200", hex: "#D2F5FF" },
      { name: "300", hex: "#C0F1FE" },
      { name: "400", hex: "#ADECFE" },
      { name: "500", hex: "#7FD6F0" },
    ],
  },
];

const typeScale = [
  { token: "text-display-1", size: "48 → 104px", sample: "Every stone, examined." },
  { token: "text-display-2", size: "40 → 76px", sample: "What the laboratory does." },
  { token: "text-display-3", size: "32 → 52px", sample: "Gemology, taught next to a laboratory." },
  { token: "text-display-4", size: "24 → 34px", sample: "Diamond screening" },
];

function Block({ title, index, children }: { title: string; index: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-navy-900 py-16">
      <Eyebrow index={index}>{title}</Eyebrow>
      <div className="mt-10">{children}</div>
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="container-site py-16">
      <h1 className="font-display text-display-2 text-navy-950">IGCC 2.0 design system</h1>
      <p className="mt-6 max-w-2xl text-lead text-muted">
        Tokens and components for every IGCC site: www, verify, academy and admin. Source of truth:{" "}
        <code className="font-mono text-base">src/app/globals.css</code> and <code className="font-mono text-base">src/components/ui</code>.
      </p>

      <Block index="01" title="Logo">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="flex h-40 items-center justify-center border border-line p-8">
            <Logo height={48} />
          </div>
          <div className="flex h-40 items-center justify-center bg-navy-950 p-8">
            <Logo variant="white" height={48} />
          </div>
          <div className="flex h-40 items-center justify-center border border-line p-6">
            <Logo variant="stacked" height={110} />
          </div>
        </div>
        <p className="mt-6 max-w-2xl text-sm text-muted">
          Official files, used unmodified. Minimum height 32px on screen. Keep clear space of at least the height of the
          &ldquo;I&rdquo; around the logo. Never recolour, outline, stretch, rotate or place it on photography without a
          solid navy or white ground.
        </p>
      </Block>

      <Block index="02" title="Colour">
        <div className="space-y-12">
          {palette.map((g) => (
            <div key={g.group}>
              <h2 className="font-display text-2xl text-navy-950">{g.group}</h2>
              <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {g.swatches.map((s) => (
                  <li key={g.group + s.name}>
                    <div
                      className="flex h-24 items-end border border-line p-3 font-mono text-xs"
                      style={{ background: s.hex, color: s.dark ? "#fff" : "#071F36" }}
                    >
                      {s.hex}
                    </div>
                    <p className="mt-2 font-mono text-sm text-navy-950">{s.name}</p>
                    {s.note && <p className="text-sm text-muted">{s.note}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Block>

      <Block index="03" title="Typography">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-5xl text-navy-950">Newsreader</p>
            <p className="mt-2 text-sm text-muted">Display. Headings, editorial moments, numerals in large sizes.</p>
          </div>
          <div>
            <p className="font-sans text-5xl font-medium text-navy-950">Inter Tight</p>
            <p className="mt-2 text-sm text-muted">Interface and body. Navigation, buttons, forms, paragraphs.</p>
          </div>
          <div>
            <p className="font-mono text-5xl text-navy-950">Mono</p>
            <p className="mt-2 text-sm text-muted">JetBrains Mono. Report numbers, indices, technical labels.</p>
          </div>
        </div>
        <ul className="mt-14 divide-y divide-line border-y border-line">
          {typeScale.map((t) => (
            <li key={t.token} className="grid gap-4 py-8 md:grid-cols-[14rem_1fr]">
              <div className="font-mono text-sm text-navy-600">
                {t.token}
                <br />
                <span className="text-navy-400">{t.size}</span>
              </div>
              <p className={`font-display text-navy-950 ${t.token}`}>{t.sample}</p>
            </li>
          ))}
          <li className="grid gap-4 py-8 md:grid-cols-[14rem_1fr]">
            <div className="font-mono text-sm text-navy-600">text-lead</div>
            <p className="max-w-2xl text-lead text-muted">Lead paragraphs introduce a section in one or two sentences.</p>
          </li>
          <li className="grid gap-4 py-8 md:grid-cols-[14rem_1fr]">
            <div className="font-mono text-sm text-navy-600">body 16px / 1.6</div>
            <p className="max-w-2xl">Body copy for descriptions and longer reading. Keep lines under 72 characters.</p>
          </li>
          <li className="grid gap-4 py-8 md:grid-cols-[14rem_1fr]">
            <div className="font-mono text-sm text-navy-600">eyebrow</div>
            <Eyebrow index="00">Section label</Eyebrow>
          </li>
        </ul>
      </Block>

      <Block index="04" title="Spacing and layout">
        <ul className="space-y-4 font-mono text-sm text-navy-950">
          {[
            ["--spacing (base)", "4px. All Tailwind spacing is a multiple."],
            ["gutter", "20 → 56px page side padding, fluid."],
            ["section", "80 → 160px vertical padding for major sections."],
            ["section-sm", "56 → 96px for compact sections."],
            ["container-site", "1376px max content width, 12-column grid inside."],
            ["breakpoints", "sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536"],
          ].map(([k, v]) => (
            <li key={k} className="grid gap-2 border-b border-line pb-4 md:grid-cols-[14rem_1fr]">
              <span className="text-navy-600">{k}</span>
              <span className="font-sans text-base">{v}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-end gap-3">
          {[1, 2, 3, 4, 6, 8, 12, 16, 24, 32].map((n) => (
            <div key={n} className="text-center">
              <div className="bg-navy-900" style={{ width: n * 4, height: n * 4 }} />
              <p className="mt-2 font-mono text-xs text-navy-500">{n * 4}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block index="05" title="Shape and glass">
        <div className="flex flex-wrap items-end gap-4">
          {[
            ["md", "rounded-md"],
            ["xl", "rounded-xl"],
            ["2xl", "rounded-2xl"],
            ["3xl", "rounded-3xl"],
            ["full", "rounded-full"],
          ].map(([k, c]) => (
            <div key={k} className="text-center">
              <div className={`size-20 border border-navy-300 bg-navy-50 ${c}`} />
              <p className="mt-2 font-mono text-xs text-navy-500">{k}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl bg-ice-50 p-8">
            <div aria-hidden="true" className="glow-ice absolute -top-10 -right-10 size-56" />
            <div className="glass relative rounded-2xl p-6">
              <p className="font-mono text-xs text-navy-600">glass</p>
              <p className="mt-2 font-display text-2xl text-navy-950">Frosted white over ice.</p>
            </div>
          </div>
          <div className="on-dark relative overflow-hidden rounded-3xl bg-navy-950 p-8 text-white">
            <div aria-hidden="true" className="glow-ice absolute -bottom-16 -left-10 size-56 opacity-30" />
            <div className="glass-dark relative rounded-2xl p-6">
              <p className="font-mono text-xs text-navy-300">glass-dark</p>
              <p className="mt-2 font-display text-2xl">Frosted panel on navy.</p>
            </div>
          </div>
        </div>
      </Block>

      <Block index="06" title="Buttons and links">
        <div className="flex flex-wrap items-center gap-4">
          <Button>Primary</Button>
          <Button arrow>Primary with arrow</Button>
          <Button variant="secondary">Secondary</Button>
          <Button size="lg" arrow>
            Large
          </Button>
          <Button disabled>Disabled</Button>
          <TextLink href="/design-system">Text link</TextLink>
        </div>
        <div className="on-dark mt-8 flex flex-wrap items-center gap-4 bg-navy-950 p-8">
          <Button variant="inverse" arrow>
            Inverse
          </Button>
          <Button variant="inverse-outline">Inverse outline</Button>
          <TextLink href="/design-system" tone="light">
            Text link on dark
          </TextLink>
        </div>
        <p className="mt-6 max-w-2xl text-sm text-muted">
          One primary action per view. Buttons are 44px (md) or 56px (lg) tall to meet touch-target guidance. Use{" "}
          <code className="font-mono">ButtonLink</code> for navigation and <code className="font-mono">Button</code> for actions.
        </p>
        <div className="mt-6">
          <ButtonLink href="/" variant="secondary">
            Back to homepage
          </ButtonLink>
        </div>
      </Block>

      <Block index="07" title="Forms">
        <form className="grid max-w-3xl gap-6 md:grid-cols-2" aria-label="Form component examples">
          <Field id="ds-name" label="Full name" required>
            <Input id="ds-name" autoComplete="name" />
          </Field>
          <Field id="ds-phone" label="Phone" required hint="Include the country code, for example +91.">
            <Input id="ds-phone" type="tel" autoComplete="tel" />
          </Field>
          <Field id="ds-email" label="Email" required error="Enter an email address like name@example.com.">
            <Input id="ds-email" type="email" aria-invalid="true" aria-describedby="ds-email-error" defaultValue="name@" />
          </Field>
          <Field id="ds-branch" label="Preferred branch" required>
            <Select id="ds-branch" defaultValue="">
              <option value="" disabled>
                Choose a branch
              </option>
              <option>Kozhikode</option>
              <option>Thrissur</option>
            </Select>
          </Field>
          <Field id="ds-msg" label="Message" className="md:col-span-2">
            <Textarea id="ds-msg" />
          </Field>
          <div className="md:col-span-2">
            <Checkbox id="ds-consent" label="I agree to IGCC contacting me about this enquiry." />
          </div>
        </form>
        <p className="mt-6 max-w-2xl text-sm text-muted">
          Labels sit above fields and are always visible. Optional fields are marked, not required ones. Errors are written
          as instructions, announced to screen readers and shown with an icon, not colour alone. These examples do not submit.
        </p>
      </Block>

      <Block index="08" title="Verification form">
        <div className="on-dark max-w-3xl bg-navy-950 p-8 md:p-12">
          <VerifyForm />
        </div>
        <div className="mt-6 max-w-3xl border border-line p-8 md:p-12">
          <VerifyForm tone="light" />
        </div>
      </Block>

      <Block index="09" title="Content gaps and image slots">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <Pending>branch phone number</Pending>
            <p className="text-sm text-muted">
              Every fact IGCC has not confirmed is wrapped in <code className="font-mono">Pending</code>. Review builds show
              them. Launch is blocked until none remain.
            </p>
          </div>
          <MediaSlot ratio="16/10" brief="describe the photograph needed here" />
        </div>
      </Block>
    </div>
  );
}
