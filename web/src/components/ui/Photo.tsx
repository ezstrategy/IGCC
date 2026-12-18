import Image from "next/image";
import { cn } from "./cn";

/**
 * Art-directed photograph in a fixed-ratio frame.
 *
 * Current images (public/images/) are crops of AI-generated visuals supplied
 * by IGCC on 2026-12-18. Every crop excludes the generated "IGCC" marks,
 * because they are not the real logo. Replace them with photography of IGCC's
 * own laboratory, classroom and team before launch.
 */
export function Photo({
  src,
  alt,
  ratio = "4/3",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className,
  preload,
  position = "center",
}: {
  src: string;
  alt: string;
  ratio?: string;
  sizes?: string;
  className?: string;
  preload?: boolean;
  /** CSS object-position, to keep faces in frame. */
  position?: string;
}) {
  return (
    <figure className={cn("relative overflow-hidden bg-navy-900", className)} style={{ aspectRatio: ratio }}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" style={{ objectPosition: position }} />
    </figure>
  );
}
