import { useMemo } from 'react';
import useIsMobile from '../../hooks/useIsMobile';
import { range, seeded } from '../../lib/random';

export default function StarField({ count = 110, seed = 7, shooting = true, className = '', style }) {
  const isMobile = useIsMobile();
  const n = isMobile ? Math.round(count * 0.55) : count;

  const stars = useMemo(() => {
    const r = seeded(seed);
    return Array.from({ length: n }, () => {
      const big = r() > 0.9;
      return {
        x: r() * 100,
        y: r() * 100,
        s: big ? range(r, 2.2, 3.2) : range(r, 0.8, 2),
        big,
        d: range(r, 2.5, 6.5),
        delay: -range(r, 0, 6),
        o: range(r, 0.45, 1),
      };
    });
  }, [n, seed]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} style={style} aria-hidden>
      {stars.map((st, i) => (
        <span
          key={i}
          className={`star ${st.big ? 'star-big' : ''}`}
          style={{
            left: `${st.x}%`,
            top: `${st.y}%`,
            width: st.s,
            height: st.s,
            animationDuration: `${st.d}s`,
            animationDelay: `${st.delay}s`,
            '--o': st.o,
          }}
        />
      ))}
      {shooting && (
        <>
          <span className="shooting-star" style={{ top: '14%', left: '78%', animationDelay: '2.5s' }} />
          <span className="shooting-star" style={{ top: '30%', left: '46%', animationDelay: '8.5s' }} />
        </>
      )}
    </div>
  );
}
