import { useMemo } from 'react';
import { range, seeded } from '../../lib/random';
import { FlowerHead } from './Butterfly';

const PETALS = ['#ffb3d1', '#ffd98a', '#c9b3ff', '#fff1f6', '#ff9fc0', '#a8d8ff', '#ffc8a8'];

/** A layered sunset flower garden. Fills its parent (absolute). */
export default function FlowerGarden({ className = 'absolute inset-x-0 bottom-0 h-1/2', seed = 8 }) {
  const { back, front, grass } = useMemo(() => {
    const r = seeded(seed);
    const pick = () => PETALS[Math.floor(r() * PETALS.length)];
    return {
      back: Array.from({ length: 46 }, () => ({
        x: range(r, 0, 1440),
        y: range(r, 150, 215),
        r: range(r, 6, 11),
        c: pick(),
        rot: range(r, 0, 60),
      })),
      front: Array.from({ length: 24 }, (_, i) => ({
        x: (i + range(r, 0.1, 0.9)) * 60,
        y: range(r, 238, 300),
        r: range(r, 13, 21),
        c: pick(),
        rot: range(r, 0, 60),
        sway: range(r, 2.6, 4.8),
        delay: -range(r, 0, 4),
        petals: r() > 0.5 ? 5 : 6,
      })),
      grass: Array.from({ length: 70 }, () => ({ x: range(r, 0, 1440), h: range(r, 18, 46), lean: range(r, -10, 10) })),
    };
  }, [seed]);

  return (
    <svg viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <radialGradient id="gardenGlow" cx="50%" cy="0%" r="70%">
          <stop offset="0" stopColor="#ffd9a6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd9a6" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* distant hills */}
      <path d="M0 120 C 200 70 380 110 560 90 C 760 66 920 120 1120 96 C 1270 80 1370 92 1440 84 L1440 360 L0 360Z" fill="#9c78b0" opacity="0.75" />
      <path d="M0 165 C 220 130 420 160 640 145 C 860 128 1060 170 1260 150 C 1350 142 1410 146 1440 144 L1440 360 L0 360Z" fill="#5d4386" />
      <rect x="0" y="140" width="1440" height="80" fill="url(#gardenGlow)" />

      {/* back row of tiny flowers */}
      {back.map((f, i) => (
        <g key={`b${i}`} opacity="0.85">
          <line x1={f.x} y1={f.y + f.r} x2={f.x} y2={f.y + f.r + 14} stroke="#6fae86" strokeWidth="1.5" />
          <FlowerHead x={f.x} y={f.y} r={f.r} petal={f.c} rot={f.rot} />
        </g>
      ))}

      <path d="M0 228 C 260 205 520 238 780 222 C 1040 206 1260 236 1440 220 L1440 360 L0 360Z" fill="#3a2862" />

      {/* front row, swaying */}
      {front.map((f, i) => (
        <g
          key={`f${i}`}
          className="flower-sway"
          style={{ transformOrigin: `${f.x}px 360px`, animationDuration: `${f.sway}s`, animationDelay: `${f.delay}s` }}
        >
          <path d={`M${f.x} 360 C ${f.x - 6} 320 ${f.x + 6} ${f.y + 40} ${f.x} ${f.y + f.r * 0.6}`} stroke="#5fa47a" strokeWidth="3" fill="none" />
          <path d={`M${f.x} ${f.y + 70} C ${f.x - 22} ${f.y + 58} ${f.x - 26} ${f.y + 66} ${f.x - 30} ${f.y + 56} C ${f.x - 18} ${f.y + 52} ${f.x - 6} ${f.y + 60} ${f.x} ${f.y + 66}`} fill="#6fbf8f" />
          <g style={{ filter: 'drop-shadow(0 0 6px rgba(255,200,230,0.7))' }}>
            <FlowerHead x={f.x} y={f.y} r={f.r} petal={f.c} rot={f.rot} petals={f.petals} />
          </g>
        </g>
      ))}

      {/* grass + front ground */}
      {grass.map((g, i) => (
        <path key={`g${i}`} d={`M${g.x} 360 Q ${g.x + g.lean} ${360 - g.h * 0.6} ${g.x + g.lean * 1.6} ${360 - g.h}`} stroke="#2f5a4a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      ))}
      <path d="M0 330 C 300 318 600 340 900 326 C 1140 316 1320 332 1440 324 L1440 360 L0 360Z" fill="#24163f" />
    </svg>
  );
}
