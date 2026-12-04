import { useMemo } from 'react';
import useIsMobile from '../../hooks/useIsMobile';
import { range, seeded } from '../../lib/random';

/** Sky lanterns rising from the bottom of the parent to the top. */
export default function Lanterns({ count = 14, seed = 21, className = 'absolute inset-0' }) {
  const isMobile = useIsMobile();
  const n = isMobile ? Math.ceil(count * 0.6) : count;

  const items = useMemo(() => {
    const r = seeded(seed);
    return Array.from({ length: n }, () => {
      const dur = range(r, 20, 36);
      return {
        x: range(r, 3, 94),
        size: range(r, 0.55, 1.3),
        dur,
        delay: -range(r, 0, dur),
        sway: range(r, 3, 6),
      };
    });
  }, [n, seed]);

  return (
    <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden>
      {items.map((l, i) => (
        <div
          key={i}
          className="lantern-track"
          style={{ left: `${l.x}%`, animationDuration: `${l.dur}s`, animationDelay: `${l.delay}s` }}
        >
          <div className="lantern-sway" style={{ animationDuration: `${l.sway}s` }}>
            <div className="lantern" style={{ '--ls': l.size }} />
          </div>
        </div>
      ))}
    </div>
  );
}
