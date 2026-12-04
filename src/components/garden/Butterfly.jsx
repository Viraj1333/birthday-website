import { useId } from 'react';

export const BUTTERFLY_COLORS = [
  ['#ffd1e6', '#f48fb1'],
  ['#e6dcff', '#a78bfa'],
  ['#fff1c1', '#f5b971'],
  ['#d6efff', '#6aaee0'],
  ['#ffe0d1', '#f39a7b'],
];

/** A soft, glowing butterfly with flapping wings. */
export default function Butterfly({ colors = BUTTERFLY_COLORS[0], size = 56, flap = 0.32, glow = true, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const [light, deep] = colors;
  return (
    <svg
      viewBox="0 0 100 80"
      width={size}
      height={size * 0.8}
      className={`overflow-visible ${className}`}
      style={{ '--flap': `${flap}s`, filter: glow ? `drop-shadow(0 0 8px ${deep})` : undefined }}
      aria-hidden
    >
      <defs>
        <radialGradient id={`${uid}w`} cx="50%" cy="50%" r="70%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor={light} />
          <stop offset="1" stopColor={deep} />
        </radialGradient>
      </defs>
      <g className="wing-l">
        <path d="M48 38 C 36 8 6 0 4 18 C 2 32 22 42 48 40 Z" fill={`url(#${uid}w)`} />
        <path d="M48 42 C 30 44 12 56 18 70 C 24 80 42 66 48 46 Z" fill={`url(#${uid}w)`} opacity="0.92" />
        <circle cx="20" cy="20" r="3.2" fill="#fff" opacity="0.75" />
      </g>
      <g className="wing-r">
        <path d="M52 38 C 64 8 94 0 96 18 C 98 32 78 42 52 40 Z" fill={`url(#${uid}w)`} />
        <path d="M52 42 C 70 44 88 56 82 70 C 76 80 58 66 52 46 Z" fill={`url(#${uid}w)`} opacity="0.92" />
        <circle cx="80" cy="20" r="3.2" fill="#fff" opacity="0.75" />
      </g>
      <ellipse cx="50" cy="42" rx="2.6" ry="15" fill="#4b2f5f" />
      <path d="M49 28 C 46 20 42 16 38 14 M51 28 C 54 20 58 16 62 14" stroke="#4b2f5f" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** A simple stylised flower (used in the garden and previews). */
export function FlowerHead({ x, y, r, petal, center = '#fff1c1', petals = 6, rot = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {Array.from({ length: petals }, (_, i) => (
        <ellipse key={i} cx="0" cy={-r * 0.62} rx={r * 0.42} ry={r * 0.66} fill={petal} transform={`rotate(${(360 / petals) * i})`} />
      ))}
      <circle r={r * 0.3} fill={center} />
    </g>
  );
}
