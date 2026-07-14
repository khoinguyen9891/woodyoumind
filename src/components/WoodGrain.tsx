/**
 * Stand-in artwork for a product photo. Renders a seeded, wood-grain-ish
 * texture so the shop doesn't look empty before real photos are shot.
 * Swap the <WoodGrain seed={product.seed} /> usage for a real <Image> once
 * you have photography — see README for where.
 */

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const HUES = [
  { light: "#c99a6d", mid: "#8a6240", dark: "#4a3324" },
  { light: "#d1a978", mid: "#96703f", dark: "#5a3a20" },
  { light: "#c78f5f", mid: "#7c5738", dark: "#432c1c" },
  { light: "#d6b483", mid: "#9c7548", dark: "#553824" },
];

export default function WoodGrain({
  seed,
  className = "",
  showBadge = true,
}: {
  seed: number;
  className?: string;
  showBadge?: boolean;
}) {
  const rand = mulberry32(seed * 9301 + 49297);
  const palette = HUES[Math.floor(rand() * HUES.length)];
  const filterId = `grain-${seed}`;
  const rings = Array.from({ length: 5 }, (_, i) => {
    const cx = 50 + (rand() - 0.5) * 30;
    const cy = 50 + (rand() - 0.5) * 30;
    const r = 20 + i * (10 + rand() * 6);
    return { cx, cy, r };
  });

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: palette.dark }}
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <filter id={filterId}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.09"
              numOctaves={3}
              seed={seed}
              result="noise"
            />
            <feColorMatrix in="noise" type="saturate" values="0" />
          </filter>
          <linearGradient id={`grad-${seed}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={palette.light} />
            <stop offset="55%" stopColor={palette.mid} />
            <stop offset="100%" stopColor={palette.dark} />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#grad-${seed})`} />
        {rings.map((ring, i) => (
          <circle
            key={i}
            cx={ring.cx}
            cy={ring.cy}
            r={ring.r}
            fill="none"
            stroke={palette.dark}
            strokeOpacity={0.18}
            strokeWidth={0.6}
          />
        ))}
        <rect
          width="100"
          height="100"
          filter={`url(#${filterId})`}
          opacity={0.16}
          style={{ mixBlendMode: "overlay" }}
        />
        <rect
          width="100"
          height="100"
          fill="black"
          opacity={0}
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.35) 100%)",
          }}
        />
      </svg>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          boxShadow: "inset 0 0 40px 10px rgba(0,0,0,0.35)",
        }}
      />
      {showBadge && (
        <span className="absolute bottom-2 left-2 rounded-full bg-black/30 px-2 py-0.5 text-[10px] tracking-wide text-linen/80 backdrop-blur-sm">
          photo coming soon
        </span>
      )}
    </div>
  );
}
