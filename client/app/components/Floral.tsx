/**
 * Hand-drawn style floral sprig. The stem and leaves draw themselves in, the blossoms
 * open, then the whole sprig gently sways (animations live in globals.css).
 * Size and position it with className, e.g. "absolute -left-10 bottom-0 w-40".
 */

type Props = { className?: string; delay?: number };

function Blossom({ x, y, r, d }: { x: number; y: number; r: number; d: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="bloom" style={{ "--d": `${d}s` } as React.CSSProperties}>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse
            key={a}
            cx={0}
            cy={-r * 0.62}
            rx={r * 0.42}
            ry={r * 0.62}
            transform={`rotate(${a})`}
            fill="var(--rose-soft)"
            fillOpacity={0.85}
            stroke="var(--rose)"
            strokeWidth={1.2}
          />
        ))}
        <circle r={r * 0.26} fill="var(--rose)" />
      </g>
    </g>
  );
}

export default function Floral({ className = "", delay = 0 }: Props) {
  const stroke = {
    fill: "none",
    stroke: "var(--rose)",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    pathLength: 1,
    className: "stroke",
  };
  const leaf = { ...stroke, fill: "var(--blush)" };
  const t = (s: number) => ({ "--d": `${delay + s}s` }) as React.CSSProperties;

  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      <svg viewBox="0 0 200 320" className="floral h-auto w-full overflow-visible">
        {/* stem + side branches */}
        <path {...stroke} style={t(0)} d="M100 318 C 88 250, 132 205, 106 140 S 94 62, 124 22" />
        <path {...stroke} style={t(0.5)} d="M110 205 C 138 192, 158 165, 166 132" />
        <path {...stroke} style={t(0.7)} d="M104 152 C 78 138, 58 112, 52 82" />
        {/* leaves */}
        <path {...leaf} style={t(0.4)} d="M98 272 C 70 264, 60 242, 62 228 C 82 232, 96 248, 98 272 Z" />
        <path {...leaf} style={t(0.6)} d="M114 236 C 144 232, 160 212, 160 198 C 138 200, 120 214, 114 236 Z" />
        <path {...leaf} style={t(0.8)} d="M106 176 C 80 172, 70 156, 70 142 C 90 146, 103 158, 106 176 Z" />
        <path {...leaf} style={t(1.0)} d="M110 96 C 135 90, 146 72, 146 60 C 126 64, 112 78, 110 96 Z" />
        {/* blossoms + bud */}
        <Blossom x={124} y={22} r={20} d={delay + 1.5} />
        <Blossom x={166} y={130} r={15} d={delay + 1.75} />
        <Blossom x={52} y={80} r={16} d={delay + 1.95} />
        <g transform="translate(142 178)">
          <circle className="bloom" style={t(2.1)} r={5} fill="var(--rose)" />
        </g>
      </svg>
    </div>
  );
}
