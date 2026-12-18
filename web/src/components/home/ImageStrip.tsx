import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

const images = [
  { src: "/images/diamond-tweezers.webp", alt: "A round brilliant diamond held in tweezers", caption: "Diamonds" },
  { src: "/images/loupe.webp", alt: "Examining a diamond through a loupe", caption: "Examination" },
  { src: "/images/gem-tray.webp", alt: "Sapphire, emerald, ruby and diamonds in a sorting tray", caption: "Coloured gemstones" },
];

/** Full-width band of laboratory photography between the services index and the process. */
export function ImageStrip() {
  return (
    <section aria-label="Inside the laboratory" className="bg-white pb-section-sm">
      <div className="container-site grid gap-4 md:grid-cols-12">
        {images.map((img, i) => (
          <Reveal key={img.src} delay={i * 0.06} className={i === 0 ? "md:col-span-5" : i === 1 ? "md:col-span-4" : "md:col-span-3"}>
            <Photo src={img.src} alt={img.alt} ratio={i === 2 ? "3/4" : "4/5"} sizes="(min-width: 768px) 40vw, 100vw" className="md:h-[28rem] md:aspect-auto!" />
            <p className="mt-3 eyebrow text-navy-500">{img.caption}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
