import Image from "next/image";
import { cn } from "./cn";

/**
 * The official IGCC logo, used exactly as supplied (public/brand/).
 * Never redraw, recolour, stretch or crop it. Only the supplied variants exist:
 * navy (on light), white (on dark), stacked navy.
 */
const variants = {
  navy: { src: "/brand/logo-navy.png", w: 2288, h: 446 },
  white: { src: "/brand/logo-white.png", w: 4012, h: 782 },
  stacked: { src: "/brand/logo-stacked-navy.png", w: 1242, h: 1234 },
} as const;

export function Logo({
  variant = "navy",
  height = 40,
  className,
  preload,
  fluid,
}: {
  variant?: keyof typeof variants;
  height?: number;
  className?: string;
  preload?: boolean;
  /** When true, width comes from className (e.g. "w-40 sm:w-52") instead of height. */
  fluid?: boolean;
}) {
  const v = variants[variant];
  const width = Math.round((v.w / v.h) * height);
  return (
    <Image
      src={v.src}
      alt="International Gemological Certification Centre (IGCC)"
      width={width}
      height={height}
      preload={preload}
      className={cn("block h-auto max-w-full", className)}
      style={fluid ? { height: "auto" } : { width, height: "auto" }}
      sizes={`${width}px`}
    />
  );
}
