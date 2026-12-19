"use client";

import Script from "next/script";
import { useId, useState, type FormEvent } from "react";
import { branches } from "@/content/site";
import { PUBLIC_API_URL } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";
import { Checkbox, Field, Input, Select, Textarea } from "@/components/ui/Field";

/**
 * Enquiry form for the contact, school and business pages.
 *
 * With NEXT_PUBLIC_ENQUIRY_API_ENABLED="true" and NEXT_PUBLIC_API_URL set, it posts to
 * the IGCC API (POST /enquiries), protected by Cloudflare Turnstile when
 * NEXT_PUBLIC_TURNSTILE_SITE_KEY is set. Otherwise it validates and then says plainly
 * that nothing was sent, with the branch phone numbers. It never pretends to send.
 */
const ENQUIRY_API_ENABLED = process.env.NEXT_PUBLIC_ENQUIRY_API_ENABLED === "true" && !!PUBLIC_API_URL;
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

export type EnquiryType = "GENERAL" | "ADMISSION" | "BUSINESS";
type Errors = Partial<Record<"name" | "phone" | "email" | "branch" | "consent" | "form", string>>;
type Outcome = "idle" | "sending" | "sent" | "offline";

export function validateEnquiry(f: { name: string; phone: string; email: string; branch: string; consent: boolean }): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Enter your name.";
  if (!/^\+?[0-9 ()-]{7,20}$/.test(f.phone.trim())) e.phone = "Enter a phone number, for example +91 98765 43210.";
  if (f.email.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) e.email = "Enter an email address like name@example.com.";
  if (!f.branch) e.branch = "Choose a branch.";
  if (!f.consent) e.consent = "Tick the box so IGCC can reply to you.";
  return e;
}

function Phones() {
  return (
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
  );
}

export function EnquiryForm({ type = "GENERAL", topic, topics, solid }: { type?: EnquiryType; topic: string; topics?: string[]; /** Opaque white panel. */ solid?: boolean }) {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [outcome, setOutcome] = useState<Outcome>("idle");
  const panel = cn("rounded-3xl p-6 text-ink sm:p-8", solid ? "bg-white shadow-[0_24px_48px_-28px_rgb(7_31_54/0.35)] ring-1 ring-line" : "glass");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const values = {
      name: String(f.get("name") ?? ""),
      phone: String(f.get("phone") ?? ""),
      email: String(f.get("email") ?? ""),
      branch: String(f.get("branch") ?? ""),
      consent: !!f.get("consent"),
    };
    const next = validateEnquiry(values);
    setErrors(next);
    if (Object.keys(next).length) return;
    if (!ENQUIRY_API_ENABLED) return setOutcome("offline");

    setOutcome("sending");
    try {
      const res = await fetch(`${PUBLIC_API_URL}/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          ...values,
          topic: String(f.get("topic") ?? "") || undefined,
          message: String(f.get("message") ?? "") || undefined,
          turnstileToken: String(f.get("cf-turnstile-response") ?? "") || undefined,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setOutcome("sent");
    } catch {
      setOutcome("idle");
      setErrors({ form: "Your enquiry could not be sent. Please try again, or call a branch below." });
    }
  };

  const err = (k: keyof Errors) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${id}-${k}-error` } : {});

  if (outcome === "sent" || outcome === "offline") {
    return (
      <div role="status" className={panel}>
        {outcome === "sent" ? (
          <>
            <p className="font-display text-2xl text-navy-950">Thank you. Your enquiry has been sent.</p>
            <p className="mt-3 text-navy-800">The branch you chose will contact you. If it is urgent, please call.</p>
          </>
        ) : (
          <>
            <p className="font-display text-2xl text-navy-950">Online enquiries are not connected yet.</p>
            <p className="mt-3 text-navy-800">Nothing was sent. Please call the branch nearest to you and we will help directly.</p>
          </>
        )}
        <Phones />
        <button type="button" onClick={() => setOutcome("idle")} className="mt-6 text-sm font-medium text-navy-700 underline underline-offset-4">
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label={`${topic} enquiry`} className={cn("grid gap-6 md:grid-cols-2", panel)}>
      <Field id={`${id}-name`} label="Full name" required error={errors.name}>
        <Input id={`${id}-name`} name="name" autoComplete="name" maxLength={120} {...err("name")} />
      </Field>
      <Field id={`${id}-phone`} label="Phone" required error={errors.phone} hint="Include the country code, for example +91.">
        <Input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" maxLength={20} {...err("phone")} />
      </Field>
      <Field id={`${id}-email`} label="Email" error={errors.email}>
        <Input id={`${id}-email`} name="email" type="email" autoComplete="email" maxLength={200} {...err("email")} />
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
        <Textarea id={`${id}-msg`} name="message" maxLength={2000} />
      </Field>
      <div className="md:col-span-2">
        <Checkbox id={`${id}-consent`} name="consent" label="I agree to IGCC contacting me about this enquiry." {...err("consent")} />
        {errors.consent && (
          <p id={`${id}-consent-error`} role="alert" className="mt-2 text-sm font-medium text-ink">
            {errors.consent}
          </p>
        )}
      </div>
      {ENQUIRY_API_ENABLED && TURNSTILE_SITE_KEY && (
        <div className="md:col-span-2">
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} />
        </div>
      )}
      {errors.form && (
        <p role="alert" className="text-sm font-medium text-ink md:col-span-2">
          {errors.form}
        </p>
      )}
      <div className="md:col-span-2">
        <Button type="submit" size="lg" arrow disabled={outcome === "sending"}>
          {outcome === "sending" ? "Sending…" : "Send enquiry"}
        </Button>
      </div>
    </form>
  );
}
