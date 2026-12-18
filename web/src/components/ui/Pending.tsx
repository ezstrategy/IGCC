import type { ReactNode } from "react";
import { cn } from "./cn";

/**
 * Marks content that IGCC must supply or confirm before launch.
 *
 * Shown when NEXT_PUBLIC_SHOW_CONTENT_NOTES is not "false" (default: shown),
 * so reviewers always see where real information is still missing. The
 * production build sets it to "false"; launch acceptance requires that no
 * <Pending> remains in the page tree (see docs/DESIGN_SYSTEM.md).
 */
export const showContentNotes = process.env.NEXT_PUBLIC_SHOW_CONTENT_NOTES !== "false";

export function Pending({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  if (!showContentNotes) return null;
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-start gap-2 rounded-md border border-dashed px-2.5 py-1.5 font-mono text-[0.75rem] leading-snug",
        tone === "light"
          ? "border-navy-400 bg-white/70 text-navy-700"
          : "border-ice-400/50 bg-navy-950/40 text-ice-300",
        className,
      )}
    >
      <span aria-hidden="true" className="mt-[0.3em] block size-1.5 shrink-0 rotate-45 bg-current" />
      <span>
        <span className="font-semibold">IGCC to supply:</span> {children}
      </span>
    </span>
  );
}
