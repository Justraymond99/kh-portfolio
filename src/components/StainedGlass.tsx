"use client";

/**
 * A Kingdom Hearts "Dive to the Heart" Station of Awakening.
 * Cohesive blue/teal stained glass with gold leading, an ornate border,
 * jeweled medallions around the rim, and the KH crown at the heart.
 */

const SEGMENTS = 16;

// Tonal blues & teals — harmonious like a real KH station (not a rainbow).
const OUTER = ["#1e3a8a", "#0e7490", "#1d4ed8", "#155e75"];
const INNER = ["#3b82f6", "#06b6d4", "#2563eb", "#22d3ee"];

const cx = 200;
const cy = 200;

function r2(n: number) {
  return Number(n.toFixed(3));
}

function polar(r: number, deg: number): [number, number] {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [r2(cx + r * Math.cos(rad)), r2(cy + r * Math.sin(rad))];
}

function segment(
  rInner: number,
  rOuter: number,
  startAngle: number,
  endAngle: number
) {
  const [x1, y1] = polar(rOuter, startAngle);
  const [x2, y2] = polar(rOuter, endAngle);
  const [x3, y3] = polar(rInner, endAngle);
  const [x4, y4] = polar(rInner, startAngle);
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${rOuter} ${rOuter} 0 ${large} 1 ${x2} ${y2} L ${x3} ${y3} A ${rInner} ${rInner} 0 ${large} 0 ${x4} ${y4} Z`;
}

export default function StainedGlass() {
  const step = 360 / SEGMENTS;

  // Jeweled medallions seated on the gold border ring.
  const medallions = Array.from({ length: 8 }, (_, i) => {
    const [mx, my] = polar(186, i * 45);
    return { mx, my, key: i };
  });

  return (
    <svg
      viewBox="0 0 400 400"
      className="h-full w-full drop-shadow-[0_0_45px_rgba(59,130,246,0.4)]"
      aria-hidden
    >
      <defs>
        <radialGradient id="sgHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(125,211,252,0.55)" />
          <stop offset="100%" stopColor="rgba(125,211,252,0)" />
        </radialGradient>
        <radialGradient id="sgCenter" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="60%" stopColor="#0b1f57" />
          <stop offset="100%" stopColor="#050a1c" />
        </radialGradient>
        <linearGradient id="sgGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff6d6" />
          <stop offset="45%" stopColor="#f5d169" />
          <stop offset="100%" stopColor="#9a6a1f" />
        </linearGradient>
        <linearGradient id="sgLead" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(245,209,105,0.95)" />
          <stop offset="100%" stopColor="rgba(245,209,105,0.45)" />
        </linearGradient>
        <radialGradient id="sgJewel" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#bff3ff" />
          <stop offset="55%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#0e5e7a" />
        </radialGradient>
      </defs>

      {/* outer halo */}
      <circle cx={cx} cy={cy} r={198} fill="url(#sgHalo)" opacity={0.5} />

      {/* ornate gold border band */}
      <circle cx={cx} cy={cy} r={190} fill="none" stroke="url(#sgGold)" strokeWidth={6} />
      <circle cx={cx} cy={cy} r={181} fill="none" stroke="url(#sgGold)" strokeWidth={2} opacity={0.7} />

      {/* beading dots around the rim */}
      {Array.from({ length: 48 }).map((_, i) => {
        const [bx, by] = polar(190, (i * 360) / 48);
        return <circle key={`b-${i}`} cx={bx} cy={by} r={1.6} fill="#fff6d6" opacity={0.85} />;
      })}

      {/* outer ring of stained-glass panes */}
      {Array.from({ length: SEGMENTS }).map((_, i) => (
        <path
          key={`o-${i}`}
          d={segment(112, 178, i * step, (i + 1) * step)}
          fill={OUTER[i % OUTER.length]}
          fillOpacity={0.85}
          stroke="url(#sgLead)"
          strokeWidth={2.5}
        />
      ))}

      {/* inner ring of panes, offset for a woven mandala look */}
      {Array.from({ length: SEGMENTS }).map((_, i) => (
        <path
          key={`i-${i}`}
          d={segment(70, 112, i * step + step / 2, (i + 1) * step + step / 2)}
          fill={INNER[i % INNER.length]}
          fillOpacity={0.7}
          stroke="url(#sgLead)"
          strokeWidth={2}
        />
      ))}

      {/* concentric lead lines */}
      <circle cx={cx} cy={cy} r={178} fill="none" stroke="url(#sgLead)" strokeWidth={3} />
      <circle cx={cx} cy={cy} r={112} fill="none" stroke="url(#sgLead)" strokeWidth={3} />
      <circle cx={cx} cy={cy} r={70} fill="none" stroke="url(#sgLead)" strokeWidth={2.5} />

      {/* jeweled medallions seated on the border */}
      {medallions.map(({ mx, my, key }) => (
        <g key={`m-${key}`}>
          <circle cx={mx} cy={my} r={11} fill="url(#sgGold)" />
          <circle cx={mx} cy={my} r={8} fill="url(#sgJewel)" />
          <circle cx={mx} cy={my} r={8} fill="none" stroke="#06384a" strokeWidth={0.8} opacity={0.5} />
        </g>
      ))}

      {/* central disc */}
      <circle cx={cx} cy={cy} r={66} fill="url(#sgCenter)" />
      <circle cx={cx} cy={cy} r={66} fill="none" stroke="url(#sgGold)" strokeWidth={3} />

      {/* radiant glow behind the crown */}
      <circle cx={cx} cy={cy} r={40} fill="url(#sgHalo)" opacity={0.6} />

      {/* Kingdom Hearts crown emblem */}
      <g transform={`translate(${cx}, ${cy + 4})`}>
        <path
          d="M -34 18 L -34 -8 L -16 8 L 0 -22 L 16 8 L 34 -8 L 34 18 Z"
          fill="url(#sgGold)"
          stroke="#5b3c0c"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        {/* base bar */}
        <rect x={-34} y={16} width={68} height={8} rx={3} fill="url(#sgGold)" stroke="#5b3c0c" strokeWidth={2} />
        {/* peak jewels */}
        <circle cx={-34} cy={-8} r={4.5} fill="#fff6d6" stroke="#5b3c0c" strokeWidth={1.5} />
        <circle cx={0} cy={-22} r={5} fill="#fff6d6" stroke="#5b3c0c" strokeWidth={1.5} />
        <circle cx={34} cy={-8} r={4.5} fill="#fff6d6" stroke="#5b3c0c" strokeWidth={1.5} />
      </g>
    </svg>
  );
}
