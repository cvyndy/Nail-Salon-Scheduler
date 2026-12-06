"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/*
 * Floral decorations used across the site (animations live in globals.css).
 * Each piece waits until it scrolls into view, then draws / blooms itself in.
 *
 *  <Floral />         a single sprig (stem, leaves, blossoms) that sways
 *  <FloralDivider />  a horizontal vine used between sections
 *  <Petals />         soft petals drifting down behind a section
 */

type Tone = "rose" | "light" | "white";

const palette = (tone: Tone) =>
  tone === "white"
    ? { stroke: "#fff", leaf: "transparent", petal: "rgb(255 255 255 / 0.12)", core: "#fff" }
    : tone === "light"
      ? { stroke: "var(--rose-soft)", leaf: "rgb(243 193 185 / 0.16)", petal: "rgb(243 193 185 / 0.5)", core: "var(--rose-soft)" }
      : { stroke: "var(--rose)", leaf: "var(--blush)", petal: "var(--rose-soft)", core: "var(--rose)" };

/** Adds `.in` once the element is on screen, which un-pauses its animations. */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Blossom({ x, y, r, d, tone }: { x: number; y: number; r: number; d: number; tone: Tone }) {
  const c = palette(tone);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="bloom" style={{ "--d": `${d}s` } as CSSProperties}>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse
            key={a}
            cx={0}
            cy={-r * 0.62}
            rx={r * 0.42}
            ry={r * 0.62}
            transform={`rotate(${a})`}
            fill={c.petal}
            fillOpacity={0.85}
            stroke={c.stroke}
            strokeWidth={1.1}
          />
        ))}
        <circle r={r * 0.26} fill={c.core} />
      </g>
    </g>
  );
}

const leafPath = "M0 0 C 6 -9, 18 -9, 26 0 C 18 7, 6 7, 0 0 Z";

/** Single sprig. Size and place it with className, e.g. "absolute -left-8 bottom-0 w-40". */
export default function Floral({
  className = "",
  delay = 0,
  tone = "rose",
}: {
  className?: string;
  delay?: number;
  tone?: Tone;
}) {
  const ref = useInView<HTMLDivElement>();
  const c = palette(tone);
  const stroke = {
    fill: "none",
    stroke: c.stroke,
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    pathLength: 1,
    className: "stroke",
  };
  const leaf = { ...stroke, fill: c.leaf };
  const t = (s: number) => ({ "--d": `${delay + s}s` }) as CSSProperties;

  return (
    <div ref={ref} aria-hidden className={`floral-root pointer-events-none ${className}`}>
      <svg viewBox="0 0 200 320" className="floral h-auto w-full overflow-visible">
        <path {...stroke} style={t(0)} d="M100 318 C 88 250, 132 205, 106 140 S 94 62, 124 22" />
        <path {...stroke} style={t(0.5)} d="M110 205 C 138 192, 158 165, 166 132" />
        <path {...stroke} style={t(0.7)} d="M104 152 C 78 138, 58 112, 52 82" />
        <path {...leaf} style={t(0.4)} d="M98 272 C 70 264, 60 242, 62 228 C 82 232, 96 248, 98 272 Z" />
        <path {...leaf} style={t(0.6)} d="M114 236 C 144 232, 160 212, 160 198 C 138 200, 120 214, 114 236 Z" />
        <path {...leaf} style={t(0.8)} d="M106 176 C 80 172, 70 156, 70 142 C 90 146, 103 158, 106 176 Z" />
        <path {...leaf} style={t(1.0)} d="M110 96 C 135 90, 146 72, 146 60 C 126 64, 112 78, 110 96 Z" />
        <Blossom x={124} y={22} r={20} d={delay + 1.5} tone={tone} />
        <Blossom x={166} y={130} r={15} d={delay + 1.75} tone={tone} />
        <Blossom x={52} y={80} r={16} d={delay + 1.95} tone={tone} />
        <g transform="translate(142 178)">
          <circle className="bloom" style={t(2.1)} r={5} fill={c.core} />
        </g>
      </svg>
    </div>
  );
}

/** Horizontal vine with leaves and blossoms. Centered; set width with className. */
export function FloralDivider({ className = "", tone = "rose" }: { className?: string; tone?: Tone }) {
  const ref = useInView<HTMLDivElement>();
  const c = palette(tone);
  const leaves: [number, number, number][] = [
    [40, 33, -30], [92, 22, 200], [150, 36, -20], [205, 25, 210], [245, 34, -35],
    [355, 26, 215], [395, 35, -25], [450, 22, 200], [508, 34, -30], [560, 26, 205],
  ];
  return (
    <div ref={ref} aria-hidden className={`floral-root pointer-events-none mx-auto ${className}`}>
      <svg viewBox="0 0 600 60" className="h-auto w-full overflow-visible">
        <path
          className="stroke"
          pathLength={1}
          d="M4 30 C 80 12, 160 48, 300 30 S 520 12, 596 30"
          fill="none"
          stroke={c.stroke}
          strokeWidth={1.3}
          strokeLinecap="round"
          style={{ "--d": "0s" } as CSSProperties}
        />
        {leaves.map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path
              className="bloom"
              d={leafPath}
              fill={c.leaf}
              stroke={c.stroke}
              strokeWidth={1}
              style={{ "--d": `${0.5 + Math.abs(300 - x) / 400}s` } as CSSProperties}
            />
          </g>
        ))}
        <Blossom x={300} y={30} r={16} d={0.9} tone={tone} />
        <Blossom x={170} y={32} r={8} d={1.3} tone={tone} />
        <Blossom x={430} y={28} r={8} d={1.3} tone={tone} />
      </svg>
    </div>
  );
}

// Fixed positions (no randomness, so server and browser render the same thing)
const PETALS = [
  { left: 4, size: 14, dur: 17, delay: -2, dx: 40 },
  { left: 14, size: 10, dur: 21, delay: -11, dx: -30 },
  { left: 23, size: 16, dur: 19, delay: -6, dx: 50 },
  { left: 35, size: 9, dur: 23, delay: -15, dx: -20 },
  { left: 46, size: 13, dur: 18, delay: -9, dx: 35 },
  { left: 57, size: 11, dur: 22, delay: -3, dx: -45 },
  { left: 66, size: 15, dur: 20, delay: -13, dx: 25 },
  { left: 76, size: 10, dur: 24, delay: -7, dx: -35 },
  { left: 86, size: 14, dur: 18, delay: -16, dx: 30 },
  { left: 94, size: 9, dur: 21, delay: -5, dx: -25 },
];

/** Petals drifting down. Put inside a `relative overflow-hidden` section. */
export function Petals({ tone = "rose", className = "" }: { tone?: Tone; className?: string }) {
  const c = palette(tone);
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {PETALS.map((p, i) => (
        <svg
          key={i}
          viewBox="0 0 20 24"
          className="petal absolute -top-8"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              animationDuration: `${p.dur}s`,
              animationDelay: `${p.delay}s`,
              "--dx": `${p.dx}px`,
            } as CSSProperties
          }
        >
          <path d="M10 1 C 18 6, 19 16, 10 23 C 1 16, 2 6, 10 1 Z" fill={c.petal} />
        </svg>
      ))}
    </div>
  );
}
