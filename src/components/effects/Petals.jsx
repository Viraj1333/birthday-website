import { useMemo } from 'react';
import useIsMobile from '../../hooks/useIsMobile';
import { range, seeded } from '../../lib/random';

/** Cherry-blossom petals drifting down the viewport. Use inside a fixed container. */
export default function Petals({ count = 18, seed = 11, className = 'fixed inset-0' }) {
  const isMobile = useIsMobile();
  const n = isMobile ? Math.ceil(count * 0.55) : count;

  const petals = useMemo(() => {
    const r = seeded(seed);
    return Array.from({ length: n }, () => {
      const dur = range(r, 11, 22);
      return {
        x: range(r, -5, 100),
        s: range(r, 9, 17),
        dur,
        delay: -range(r, 0, dur),
        dx: `${range(r, -15, 30).toFixed(1)}vw`,
        sway: range(r, 2.4, 4.4),
      };
    });
  }, [n, seed]);

  return (
    <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden>
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal-wrap"
          style={{ left: `${p.x}%`, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`, '--dx': p.dx }}
        >
          <span className="petal" style={{ '--s': `${p.s}px`, animationDuration: `${p.sway}s` }} />
        </span>
      ))}
    </div>
  );
}
