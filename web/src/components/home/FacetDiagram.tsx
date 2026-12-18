"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Crown view of a round brilliant cut, drawn as a plotting diagram of the
 * kind found on grading reports. Pure geometry: 8 table vertices, 8 star
 * facets, 8 bezel (kite) facets and 16 upper girdle facets.
 * This is an illustration, not the IGCC logo emblem.
 */
const C = 200;
const R = 170; // girdle
const RT = 92; // table vertex radius
const RS = 128; // star facet point radius

const pt = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
};
const line = (a: readonly [number, number], b: readonly [number, number]) => `M${a[0].toFixed(2)} ${a[1].toFixed(2)}L${b[0].toFixed(2)} ${b[1].toFixed(2)}`;

const tableAngles = Array.from({ length: 8 }, (_, k) => k * 45 + 22.5 - 90);
const starAngles = Array.from({ length: 8 }, (_, k) => k * 45 - 90);

const table = tableAngles.map((a) => pt(RT, a));
const tablePath = table.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join("") + "Z";

const facetPaths: string[] = [];
starAngles.forEach((sa, k) => {
  const star = pt(RS, sa);
  const prevTable = table[(k + 7) % 8];
  const nextTable = table[k];
  // star facet edges
  facetPaths.push(line(prevTable, star), line(star, nextTable));
  // bezel lower edges meet the girdle at the table-vertex angle
  facetPaths.push(line(star, pt(R, tableAngles[k])), line(star, pt(R, tableAngles[(k + 7) % 8])));
  // upper girdle split
  facetPaths.push(line(star, pt(R, sa)));
});
// bezel centre lines: table vertex to girdle
tableAngles.forEach((ta, k) => facetPaths.push(line(table[k], pt(R, ta))));

const labels = [
  { text: "Table", from: pt(40, -60), to: [330, 56] as const, anchor: "start" as const },
  { text: "Star facet", from: pt(RS - 8, -90), to: [330, 92] as const, anchor: "start" as const },
  { text: "Bezel facet", from: pt(140, -22.5), to: [392, 150] as const, anchor: "start" as const },
  { text: "Upper girdle", from: pt(158, 45), to: [392, 320] as const, anchor: "start" as const },
  { text: "Girdle", from: pt(R, 160), to: [8, 300] as const, anchor: "start" as const },
];

export function FacetDiagram({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const draw = (delay: number) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: reduce ? { duration: 0 } : { duration: 1.6, delay, ease: [0.25, 1, 0.5, 1] as const },
  });

  return (
    <svg
      viewBox="-10 0 520 400"
      className={className}
      role="img"
      aria-label="Plotting diagram of a round brilliant cut diamond seen from above, labelling the table, star, bezel, upper girdle and girdle"
    >
      <g fill="none" strokeLinejoin="round">
        <motion.circle cx={C} cy={C} r={R} stroke="currentColor" strokeWidth="1.25" {...draw(0)} />
        <motion.circle cx={C} cy={C} r={R + 14} stroke="currentColor" strokeOpacity="0.25" strokeWidth="0.75" strokeDasharray="2 5" {...draw(0.1)} />
        <motion.path d={tablePath} stroke="currentColor" strokeWidth="1.25" {...draw(0.35)} />
        <motion.path d={facetPaths.join("")} stroke="currentColor" strokeOpacity="0.55" strokeWidth="0.85" {...draw(0.6)} />
      </g>
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={reduce ? { duration: 0 } : { duration: 0.8, delay: 1.6 }}
        className="font-mono"
        fontSize="10.5"
        letterSpacing="0.08em"
      >
        {labels.map((l) => (
          <g key={l.text}>
            <path d={`M${l.from[0]} ${l.from[1]}L${l.to[0] - 6} ${l.to[1]}`} stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.75" fill="none" />
            <circle cx={l.from[0]} cy={l.from[1]} r="2" fill="currentColor" />
            <text x={l.to[0]} y={l.to[1] + 3.5} fill="currentColor" textAnchor={l.anchor}>
              {l.text.toUpperCase()}
            </text>
          </g>
        ))}
      </motion.g>
    </svg>
  );
}
