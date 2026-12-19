"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { LIVE_SITE_URL } from "@/content/site";
import { PUBLIC_API_URL } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";

/**
 * Report verification form.
 *
 * With NEXT_PUBLIC_VERIFY_API_ENABLED="true" it asks the IGCC API
 * (GET /verify/:number), which reads IGCC's certificate records read-only, and
 * shows exactly what the API returns. Otherwise it says plainly that online
 * verification on this site is not connected and points to www.igcc.in.
 * It never shows a result the API did not return.
 */
const VERIFY_API_ENABLED = process.env.NEXT_PUBLIC_VERIFY_API_ENABLED === "true" && !!PUBLIC_API_URL;
const REPORT_PATTERN = /^[A-Za-z0-9-]{4,32}$/;

export type VerifiedReport = { reportNumber: string; issuedOn: string | null; fields: { label: string; value: string }[] };

type State =
  | { kind: "idle" }
  | { kind: "checking" }
  | { kind: "invalid"; message: string }
  | { kind: "not-connected"; number: string }
  | { kind: "found"; report: VerifiedReport }
  | { kind: "not-found"; number: string }
  | { kind: "error" };

export function VerifyForm({ tone = "dark", className, autoCheck }: { tone?: "dark" | "light"; className?: string; /** Read ?report= from the URL and check it on load. */ autoCheck?: boolean }) {
  const id = useId();
  const [value, setValue] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void check(value);
  };

  const check = async (raw: string) => {
    const number = raw.trim();
    if (!number) return setState({ kind: "invalid", message: "Enter the report number printed on your IGCC report." });
    if (!REPORT_PATTERN.test(number)) return setState({ kind: "invalid", message: "Report numbers use letters, numbers and hyphens only." });
    if (!VERIFY_API_ENABLED) return setState({ kind: "not-connected", number });
    setState({ kind: "checking" });
    try {
      const res = await fetch(`${PUBLIC_API_URL}/verify/${encodeURIComponent(number)}`);
      if (res.status === 404) return setState({ kind: "not-found", number });
      if (!res.ok) throw new Error(String(res.status));
      setState({ kind: "found", report: (await res.json()) as VerifiedReport });
    } catch {
      setState({ kind: "error" });
    }
  };

  // Links from report QR codes, e.g. /verify?report=IG123 (old site: ?unique_id=IG123), check straight away.
  useEffect(() => {
    if (!autoCheck) return;
    const t = setTimeout(() => {
      const q = new URLSearchParams(window.location.search);
      const n = q.get("report") ?? q.get("unique_id");
      if (n) {
        setValue(n);
        void check(n);
      }
    }, 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dark = tone === "dark";
  const errorId = `${id}-error`;
  const box = cn("mt-4 rounded-2xl border p-4 text-[0.9375rem] leading-relaxed", dark ? "border-white/15 bg-white/5 text-navy-200" : "border-line bg-navy-50 text-navy-800");
  const strong = dark ? "text-white" : "text-navy-950";
  const link = cn("font-medium underline underline-offset-4", dark ? "text-white" : "text-navy-900");

  return (
    <form onSubmit={onSubmit} noValidate className={className} aria-label="Verify an IGCC report">
      <label htmlFor={id} className={cn("eyebrow", dark ? "text-navy-300" : "text-navy-700")}>
        Report number
      </label>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          id={id}
          name="report"
          autoComplete="off"
          spellCheck={false}
          value={value}
          maxLength={32}
          onChange={(e) => {
            setValue(e.target.value);
            if (state.kind !== "idle") setState({ kind: "idle" });
          }}
          aria-invalid={state.kind === "invalid"}
          aria-describedby={state.kind !== "idle" ? errorId : undefined}
          placeholder="Enter report number"
          className={cn(
            "h-14 w-full rounded-full border px-5 font-mono text-lg tracking-[0.06em] outline-none transition-colors sm:flex-1",
            dark
              ? "border-white/25 bg-white/5 text-white placeholder:text-navy-400 focus:border-ice-400 focus:ring-1 focus:ring-ice-400"
              : "border-navy-300 bg-white text-ink placeholder:text-navy-400 focus:border-navy-900 focus:ring-1 focus:ring-navy-900",
          )}
        />
        <Button type="submit" size="lg" variant={dark ? "inverse" : "primary"} arrow disabled={state.kind === "checking"}>
          {state.kind === "checking" ? "Checking…" : "Verify"}
        </Button>
      </div>
      <div aria-live="polite" id={errorId} className="min-h-6">
        {state.kind === "invalid" && <p className={cn("mt-3 text-sm font-medium", dark ? "text-ice-300" : "text-ink")}>{state.message}</p>}
        {state.kind === "not-connected" && (
          <div className={box}>
            <p>
              Online verification on this new site is not connected yet, so we cannot confirm report <span className="font-mono">{state.number}</span> here.
            </p>
            <p className="mt-1">
              Please verify it on the current IGCC website at{" "}
              <a href={LIVE_SITE_URL} className={link}>
                www.igcc.in
              </a>
              .
            </p>
          </div>
        )}
        {state.kind === "found" && (
          <div className={box}>
            <p className={cn("font-medium", strong)}>
              Report <span className="font-mono">{state.report.reportNumber}</span> is in IGCC&apos;s records.
            </p>
            <p className="mt-1">Compare these details with your printed report.</p>
            <dl className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-[auto_1fr]">
              {state.report.issuedOn && (
                <>
                  <dt>Issued</dt>
                  <dd className={strong}>{state.report.issuedOn}</dd>
                </>
              )}
              {state.report.fields.map((f) => (
                <div key={f.label} className="contents">
                  <dt>{f.label}</dt>
                  <dd className={strong}>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
        {state.kind === "not-found" && (
          <div className={box}>
            <p className={cn("font-medium", strong)}>
              No IGCC report was found with the number <span className="font-mono">{state.number}</span>.
            </p>
            <p className="mt-1">Check the number and try again. If it still does not match, please call a branch before relying on the report.</p>
          </div>
        )}
        {state.kind === "error" && (
          <div className={box}>
            <p>Verification is unavailable right now. Please try again shortly, or call a branch.</p>
          </div>
        )}
      </div>
    </form>
  );
}
