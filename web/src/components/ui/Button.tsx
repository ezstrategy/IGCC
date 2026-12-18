import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "inverse" | "inverse-outline";
export type ButtonSize = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-3 font-sans font-medium tracking-[0.01em] rounded-full " +
  "transition-[background-color,color,border-color] duration-200 ease-out-quart " +
  "disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-navy-900 text-white border border-navy-900 hover:bg-navy-950 hover:border-navy-950",
  secondary: "bg-transparent text-navy-900 border border-navy-900/35 hover:border-navy-900 hover:bg-navy-50",
  ghost: "bg-transparent text-navy-900 border border-transparent px-0! hover:text-navy-700",
  inverse: "on-dark bg-white text-navy-950 border border-white hover:bg-ice-100 hover:border-ice-100",
  "inverse-outline": "on-dark bg-transparent text-white border border-white/35 hover:border-white hover:bg-white/5",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-14 px-7 text-base",
};

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="size-4 transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M3 10h13M11 5l5 5-5 5" />
    </svg>
  );
}

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
};

export function buttonClasses({ variant = "primary", size = "md", className }: Omit<CommonProps, "children" | "arrow">) {
  return cn(base, variants[variant], sizes[size], className);
}

/** Button rendered as a link. Use for navigation. */
export function ButtonLink({
  variant,
  size,
  arrow,
  children,
  className,
  ...rest
}: CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link className={buttonClasses({ variant, size, className })} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

/** Button rendered as a <button>. Use for actions such as form submits. */
export function Button({
  variant,
  size,
  arrow,
  children,
  className,
  type = "button",
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}

/** Underlined text link with arrow, for "Read more" style links inside content. */
export function TextLink({
  children,
  className,
  tone = "dark",
  ...rest
}: { children: ReactNode; className?: string; tone?: "dark" | "light" } & Omit<
  ComponentProps<typeof Link>,
  "className" | "children"
>) {
  return (
    <Link
      className={cn(
        "group inline-flex items-center gap-2 font-medium underline decoration-1 underline-offset-[6px] transition-colors",
        tone === "dark"
          ? "text-navy-900 decoration-navy-900/30 hover:decoration-navy-900"
          : "on-dark text-white decoration-white/35 hover:decoration-white",
        className,
      )}
      {...rest}
    >
      {children}
      <Arrow />
    </Link>
  );
}
