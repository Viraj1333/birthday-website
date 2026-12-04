import { useMemo } from 'react';
import useIsMobile from '../../hooks/useIsMobile';
import { range, seeded } from '../../lib/random';

export default function Fireflies({
  count = 22,
  seed = 5,
  className = 'absolute inset-0',
  colors = ['#ffe9a8', '#fff4cf', '#ffd6e8'],
}) {
  const isMobile = useIsMobile();
  const n = isMobile ? Math.ceil(count * 0.55) : count;

  const flies = useMemo(() => {
    const r = seeded(seed);
    return Array.from({ length: n }, () => ({
      x: range(r, 2, 98),
      y: range(r, 5, 95),
      s: range(r, 2.5, 5),
      fx: `${range(r, -60, 60).toFixed(0)}px`,
      fy: `${range(r, -70, 30).toFixed(0)}px`,
      d1: range(r, 7, 15),
      d2: range(r, 2, 4.5),
      delay: -range(r, 0, 10),
      c: colors[Math.floor(r() * colors.length)],
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, seed]);

  return (
    <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden>
      {flies.map((f, i) => (
        <span
          key={i}
          className="firefly"
          style={{
            left: `${f.x}%`,
            top: `${f.y}%`,
            width: f.s,
            height: f.s,
            '--fx': f.fx,
            '--fy': f.fy,
            '--c': f.c,
            animationDuration: `${f.d1}s, ${f.d2}s`,
            animationDelay: `${f.delay}s, ${f.delay / 2}s`,
          }}
        />
      ))}
    </div>
  );
}
