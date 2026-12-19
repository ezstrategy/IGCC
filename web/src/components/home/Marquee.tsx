const items = [
  "Natural diamonds",
  "Laboratory-grown diamonds",
  "Coloured gemstones",
  "Jewellery reports",
  "Diamond grading course",
  "Report verification",
  "Diamond screening",
];

/** A slow ribbon of what IGCC does. Decorative: the same words appear in the page below. */
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-8 pr-8 font-display text-2xl whitespace-nowrap text-white md:text-3xl">
          {t}
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 text-ice-400" fill="currentColor">
            <path d="M8 0l2.4 5.6L16 8l-5.6 2.4L8 16l-2.4-5.6L0 8l5.6-2.4z" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden border-y border-white/10 bg-navy-900 py-5">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
