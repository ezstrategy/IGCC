"use client";

import { useId, useState, type FormEvent } from "react";
import { branches } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";
import { Checkbox, Field, Input, Select, Textarea } from "@/components/ui/Field";

/**
 * Enquiry form for contact, admissions and business pages.
 *
 * Sending enquiries needs the Phase 4 backend. Until NEXT_PUBLIC_ENQUIRY_API_ENABLED
 * is "true" the form validates input and then says plainly that nothing was sent,
 * giving the branch phone numbers instead. It never pretends to have sent anything.
 */
const ENQUIRY_API_ENABLED = process.env.NEXT_PUBLIC_ENQUIRY_API_ENABLED === "true";

type Errors = Partial<Record<"name" | "phone" | "email" | "branch" | "consent", string>>;

export function EnquiryForm({ topic, topics, solid }: { topic: string; topics?: string[]; /** Opaque white panel, for dark sections. */ solid?: boolean }) {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: Errors = {};
    if (!String(f.get("name") ?? "").trim()) next.name = "Enter your name.";
    if (!/^\+?[0-9 ()-]{7,}$/.test(String(f.get("phone") ?? "").trim())) next.phone = "Enter a phone number, for example +91 98765 43210.";
    const email = String(f.get("email") ?? "").trim();
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) next.email = "Enter an email address like name@example.com.";
    if (!f.get("branch")) next.branch = "Choose a branch.";
    if (!f.get("consent")) next.consent = "Tick the box so IGCC can reply to you.";
    setErrors(next);
    if (Object.keys(next).length) return;
    if (ENQUIRY_API_ENABLED) {
      // Phase 4: POST to the enquiry API here.
      return;
    }
    setDone(true);
  };

  const err = (k: keyof Errors) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${id}-${k}-error` } : {});

  if (done) {
    return (
      <div role="status" className={cn("rounded-3xl p-6 sm:p-8", solid ? "bg-white" : "glass")}>
        <p className="font-display text-2xl text-navy-950">Online enquiries are not connected yet.</p>
        <p className="mt-3 text-navy-800">Nothing was sent. Please call the branch nearest to you and we will help directly.</p>
        <ul className="mt-6 space-y-3">
          {branches.map((b) => (
            <li key={b.city} className="flex flex-wrap items-baseline justify-between gap-2 border-t border-line pt-3">
              <span className="text-navy-950">{b.city}</span>
              {b.phone && (
                <a href={`tel:${b.phone.tel}`} className="font-medium text-navy-900 underline decoration-navy-900/30 underline-offset-4 hover:decoration-navy-900">
                  {b.phone.display}
                </a>
              )}
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => setDone(false)} className="mt-6 text-sm font-medium text-navy-700 underline underline-offset-4">
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label={`${topic} enquiry`} className={cn("grid gap-6 rounded-3xl p-6 sm:p-8 md:grid-cols-2", solid ? "bg-white shadow-[0_24px_48px_-28px_rgb(0_0_0/0.5)]" : "glass")}>
      <Field id={`${id}-name`} label="Full name" required error={errors.name}>
        <Input id={`${id}-name`} name="name" autoComplete="name" {...err("name")} />
      </Field>
      <Field id={`${id}-phone`} label="Phone" required error={errors.phone} hint="Include the country code, for example +91.">
        <Input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" {...err("phone")} />
      </Field>
      <Field id={`${id}-email`} label="Email" error={errors.email}>
        <Input id={`${id}-email`} name="email" type="email" autoComplete="email" {...err("email")} />
      </Field>
      <Field id={`${id}-branch`} label="Branch" required error={errors.branch}>
        <Select id={`${id}-branch`} name="branch" defaultValue="" {...err("branch")}>
          <option value="" disabled>
            Choose a branch
          </option>
          {branches.map((b) => (
            <option key={b.city} value={b.city}>
              {b.alias ? `${b.city} (${b.alias})` : b.city}
            </option>
          ))}
        </Select>
      </Field>
      {topics && (
        <Field id={`${id}-topic`} label="About" className="md:col-span-2">
          <Select id={`${id}-topic`} name="topic" defaultValue={topics[0]}>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
        </Field>
      )}
      <Field id={`${id}-msg`} label="Message" className="md:col-span-2">
        <Textarea id={`${id}-msg`} name="message" />
      </Field>
      <div className="md:col-span-2">
        <Checkbox id={`${id}-consent`} name="consent" label="I agree to IGCC contacting me about this enquiry." {...err("consent")} />
        {errors.consent && (
          <p id={`${id}-consent-error`} role="alert" className="mt-2 text-sm font-medium text-ink">
            {errors.consent}
          </p>
        )}
      </div>
      <div className="md:col-span-2">
        <Button type="submit" size="lg" arrow>
          Send enquiry
        </Button>
      </div>
    </form>
  );
}
