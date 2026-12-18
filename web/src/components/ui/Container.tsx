import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Container({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cn("container-site", className)} {...rest} />;
}

type Surface = "white" | "mist" | "ice" | "navy" | "deep" | "ink";

const surfaces: Record<Surface, string> = {
  white: "bg-white text-ink",
  mist: "bg-navy-50 text-ink",
  ice: "bg-ice-50 text-ink",
  navy: "on-dark bg-navy-900 text-white",
  deep: "on-dark bg-navy-950 text-white",
  ink: "on-dark bg-ink text-white",
};

/** Page section with vertical rhythm and a brand surface. */
export function Section({
  surface = "white",
  spacing = "lg",
  className,
  ...rest
}: ComponentProps<"section"> & { surface?: Surface; spacing?: "lg" | "sm" | "none" }) {
  const pad = spacing === "lg" ? "py-section" : spacing === "sm" ? "py-section-sm" : "";
  return <section className={cn(surfaces[surface], pad, className)} {...rest} />;
}
