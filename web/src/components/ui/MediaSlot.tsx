import { cn } from "./cn";
import { Pending } from "./Pending";

/**
 * Art-directed image placeholder.
 *
 * IGCC has not yet supplied photography. Rather than use stock images that
 * would misrepresent IGCC's laboratory, each slot states what photograph
 * belongs there. Replace with next/image once photography is supplied.
 */
export function MediaSlot({
  brief,
  ratio = "4/5",
  tone = "light",
  className,
}: {
  brief: string;
  ratio?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "relative isolate overflow-hidden",
        tone === "light" ? "bg-navy-100" : "bg-navy-800",
        className,
      )}
      style={{ aspectRatio: ratio }}
    >
      <div className={cn("absolute inset-0 hairline-grid", tone === "dark" && "opacity-40 invert")} aria-hidden="true" />
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        className={cn("absolute top-1/2 left-1/2 w-1/3 -translate-1/2", tone === "light" ? "text-navy-300" : "text-navy-600")}
        fill="none"
        stroke="currentColor"
        strokeWidth="0.6"
      >
        <circle cx="50" cy="50" r="40" />
        <path d="M30 30h40v40H30zM50 10v20M50 70v20M10 50h20M70 50h20M22 22l8 8M78 22l-8 8M22 78l8-8M78 78l-8-8" />
      </svg>
      <figcaption className="absolute right-4 bottom-4 left-4">
        <Pending tone={tone}>Photograph: {brief}</Pending>
      </figcaption>
    </figure>
  );
}
