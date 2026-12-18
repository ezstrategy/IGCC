import type { ReactNode } from "react";
import { cn } from "./cn";

/** Small tracked uppercase label that sits above headings, echoing the logo's lettering. */
export function Eyebrow({
  children,
  tone = "navy",
  index,
  className,
}: {
  children: ReactNode;
  tone?: "navy" | "ice" | "muted";
  index?: string;
  className?: string;
}) {
  const color = tone === "ice" ? "text-ice-400" : tone === "muted" ? "text-navy-300" : "text-navy-900";
  return (
    <p className={cn("eyebrow flex items-center gap-4", color, className)}>
      {index && <span className="font-mono tracking-normal opacity-70">{index}</span>}
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-50" />
      <span>{children}</span>
    </p>
  );
}
