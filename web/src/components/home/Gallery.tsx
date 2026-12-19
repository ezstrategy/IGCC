import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

const tiles = [
  { src: "/images/pink-diamond.webp", alt: "A pear-shaped pink diamond held in tweezers", caption: "Diamonds", cls: "col-span-2 row-span-2", position: "center" },
  { src: "/images/loupe-diamond.webp", alt: "A diamond seen through a 10x loupe", caption: "10× loupe", cls: "", position: "center" },
  { src: "/images/blue-sapphire.webp", alt: "A cushion-cut blue sapphire", caption: "Coloured gemstones", cls: "", position: "center" },
  { src: "/images/diamond-parcels.webp", alt: "Gemologist sorting a parcel of small diamonds on a navy tray", caption: "Parcels and screening", cls: "col-span-2", position: "center 60%" },
];

/** A mosaic of the laboratory and the stones it handles. */
export function Gallery() {
  return (
    <section aria-labelledby="gallery-title" className="bg-white py-section">
      <div className="container-site">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Inside IGCC</Eyebrow>
            <h2 id="gallery-title" className="mt-6 font-display text-display-2 text-navy-950">
              Where every report begins.
            </h2>
          </div>
        </Reveal>
        <ul className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-2 md:auto-rows-[15rem] lg:grid-cols-4 lg:auto-rows-[17rem]">
          {tiles.map((t, i) => (
            <Reveal as="li" key={t.src} delay={i * 0.08} className={`zoom-on-hover group relative overflow-hidden ${t.cls}`}>
              <Photo src={t.src} alt={t.alt} ratio="auto" position={t.position} sizes="(min-width: 1024px) 50vw, 100vw" className="absolute! inset-0" />
              <span className="absolute bottom-3 left-3 rounded-full glass-navy px-3.5 py-1.5 text-sm text-white">{t.caption}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
