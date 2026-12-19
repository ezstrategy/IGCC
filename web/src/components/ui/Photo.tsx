import Image from "next/image";
import { cn } from "./cn";

/**
 * Art-directed photograph in a fixed-ratio frame.
 *
 * Images in public/images/ were supplied by IGCC on 2026-12-18: AI-enhanced
 * versions of IGCC's own photographs, plus a few AI-generated macro shots.
 * Crops exclude distorted logo marks (coats, lanyards), invented report
 * documents and other labs' branding, and the generator watermark.
 */
export function Photo({
  src,
  alt,
  ratio = "4/3",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className,
  preload,
  position = "center",
  imgClassName,
}: {
  src: string;
  alt: string;
  ratio?: string;
  sizes?: string;
  className?: string;
  preload?: boolean;
  /** CSS object-position, to keep faces in frame. */
  position?: string;
  /** Extra classes for the image itself, e.g. animate-kenburns. */
  imgClassName?: string;
}) {
  return (
    <figure className={cn("relative isolate overflow-hidden bg-navy-900", className)} style={{ aspectRatio: ratio }}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className={cn("object-cover", imgClassName)} style={{ objectPosition: position }} />
    </figure>
  );
}
