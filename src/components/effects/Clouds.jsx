import { useId, useMemo } from 'react';
import useIsMobile from '../../hooks/useIsMobile';
import { range, seeded } from '../../lib/random';

const CLOUD_PATH =
  'M22 84 C2 84 0 58 22 55 C19 32 50 22 66 39 C74 14 116 10 124 40 C144 27 174 39 168 62 C190 61 194 84 174 84 Z';

/** Soft anime-style clouds drifting across the parent (parent must be `relative overflow-hidden`). */
export default function Clouds({
  count = 4,
  seed = 3,
  top = '#ffffff',
  bottom = '#d9ccff',
  opacity = 0.35,
  minTop = 4,
  maxTop = 45,
  minW = 180,
  maxW = 380,
  speed = 1,
}) {
  const isMobile = useIsMobile();
  const uid = useId().replace(/:/g, '');
  const n = isMobile ? Math.max(2, Math.ceil(count * 0.6)) : count;

  const clouds = useMemo(() => {
    const r = seeded(seed);
    return Array.from({ length: n }, () => {
      const dur = range(r, 70, 140) / speed;
      return {
        y: range(r, minTop, maxTop),
        w: range(r, minW, maxW) * (isMobile ? 0.65 : 1),
        dur,
        delay: -range(r, 0, dur),
        o: opacity * range(r, 0.7, 1.15),
      };
    });
  }, [n, seed, minTop, maxTop, minW, maxW, speed, opacity, isMobile]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id={`${uid}cg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={top} />
            <stop offset="1" stopColor={bottom} />
          </linearGradient>
        </defs>
      </svg>
      {clouds.map((c, i) => (
        <svg
          key={i}
          viewBox="0 0 196 90"
          className="cloud"
          style={{
            top: `${c.y}%`,
            width: c.w,
            opacity: c.o,
            animationDuration: `${c.dur}s`,
            animationDelay: `${c.delay}s`,
          }}
        >
          <path d={CLOUD_PATH} fill={`url(#${uid}cg)`} />
        </svg>
      ))}
    </div>
  );
}
