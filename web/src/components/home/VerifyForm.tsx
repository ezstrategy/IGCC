"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { LIVE_SITE_URL } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";

/**
 * Report verification form.
 *
 * The secure integration with IGCC's certification system is Phase 5 work.
 * Until it exists this form never shows a result. It validates the input and
 * tells the visitor plainly that online verification on this site is not
 * connected yet, pointing them to the current verification on www.igcc.in.
 * Never simulate a successful verification.
 */
const VERIFY_API_ENABLED = process.env.NEXT_PUBLIC_VERIFY_API_ENABLED === "true";
const REPORT_PATTERN = /^[A-Za-z0-9-]{4,32}$/;

type State = { kind: "idle" } | { kind: "invalid"; message: string } | { kind: "not-connected"; number: string };

export function VerifyForm({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const id = useId();
  const router = useRouter();
  const [value, setValue] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const number = value.trim();
    if (!number) return setState({ kind: "invalid", message: "Enter the report number printed on your IGCC report." });
    if (!REPORT_PATTERN.test(number))
      return setState({ kind: "invalid", message: "Report numbers use letters, numbers and hyphens only." });
    if (VERIFY_API_ENABLED) {
      router.push(`/verify?report=${encodeURIComponent(number)}`);
      return;
    }
    setState({ kind: "not-connected", number });
  };

  const dark = tone === "dark";
  const errorId = `${id}-error`;

  return (
    <form onSubmit={onSubmit} noValidate className={className} aria-label="Verify an IGCC report">
      <label htmlFor={id} className={cn("eyebrow", dark ? "text-navy-300" : "text-navy-700")}>
        Report number
      </label>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          id={id}
          name="report"
          inputMode="text"
          autoComplete="off"
          spellCheck={false}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (state.kind !== "idle") setState({ kind: "idle" });
          }}
          aria-invalid={state.kind === "invalid"}
          aria-describedby={state.kind !== "idle" ? errorId : undefined}
          placeholder="Enter report number"
          className={cn(
            "h-14 w-full rounded-full sm:flex-1 border px-5 font-mono text-lg tracking-[0.06em] outline-none transition-colors",
            dark
              ? "border-white/25 bg-white/5 text-white placeholder:text-navy-400 focus:border-ice-400 focus:ring-1 focus:ring-ice-400"
              : "border-navy-300 bg-white text-ink placeholder:text-navy-400 focus:border-navy-900 focus:ring-1 focus:ring-navy-900",
          )}
        />
        <Button type="submit" size="lg" variant={dark ? "inverse" : "primary"} arrow>
          Verify
        </Button>
      </div>
      <div aria-live="polite" id={errorId} className="min-h-6">
        {state.kind === "invalid" && (
          <p className={cn("mt-3 text-sm font-medium", dark ? "text-ice-300" : "text-ink")}>{state.message}</p>
        )}
        {state.kind === "not-connected" && (
          <div className={cn("mt-4 border-l-2 py-1 pl-4 text-[0.9375rem] leading-relaxed", dark ? "border-ice-400 text-navy-200" : "border-navy-900 text-navy-800")}>
            <p>
              Online verification on this new site is not connected yet, so we cannot confirm report{" "}
              <span className="font-mono">{state.number}</span> here.
            </p>
            <p className="mt-1">
              Please verify it on the current IGCC website at{" "}
              <a href={LIVE_SITE_URL} className={cn("font-medium underline underline-offset-4", dark ? "text-white" : "text-navy-900")}>
                www.igcc.in
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
