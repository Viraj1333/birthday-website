import { motion } from 'framer-motion';
import useIsMobile from '../../hooks/useIsMobile';

const BULB_COLORS = ['#ffd98a', '#ffb3d1', '#c9b3ff', '#a8d8ff', '#b8f2d8'];

function Strand({ sag, count, offset = 0, top = 0 }) {
  const bulbs = Array.from({ length: count }, (_, i) => {
    const t = (i + 0.5) / count;
    // same quadratic curve as the wire path below (control point y = sag * 2 - 6)
    const y = (1 - t) * (1 - t) * 6 + 2 * (1 - t) * t * (sag * 2 - 6) + t * t * 6;
    return { x: t * 100, y, c: BULB_COLORS[(i + offset) % BULB_COLORS.length], d: ((i * 0.37) % 2.4).toFixed(2) };
  });
  return (
    <div className="absolute inset-x-0" style={{ top, height: sag + 30 }}>
      <svg viewBox={`0 0 1000 ${sag + 30}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d={`M0 6 Q500 ${sag * 2 - 6} 1000 6`} stroke="#5b4a6e" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>
      {bulbs.map((b, i) => (
        <span key={i} className="bulb" style={{ left: `${b.x}%`, top: b.y + 3, '--c': b.c, animationDelay: `${b.d}s` }} />
      ))}
    </div>
  );
}

/** Fairy-light strands across the top of the scene. */
export function StringLights() {
  const isMobile = useIsMobile();
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-40" aria-hidden>
      <Strand sag={isMobile ? 60 : 90} count={isMobile ? 11 : 22} />
      <Strand sag={isMobile ? 36 : 54} count={isMobile ? 8 : 16} offset={2} top={-4} />
    </div>
  );
}

const BALLOONS = [
  { side: 'left', x: '3%', y: '30%', w: 54, c: '#ffb3d1', d: '#e47aa5', t: 5.2, delay: 0.1 },
  { side: 'left', x: '11%', y: '50%', w: 44, c: '#c9b3ff', d: '#9479d6', t: 6.1, delay: 0.4 },
  { side: 'left', x: '5%', y: '68%', w: 50, c: '#ffd98a', d: '#e5aa52', t: 5.6, delay: 0.25, desktop: true },
  { side: 'left', x: '16%', y: '22%', w: 40, c: '#a8d8ff', d: '#6aaee0', t: 6.6, delay: 0.55, desktop: true },
  { side: 'right', x: '4%', y: '28%', w: 52, c: '#c9b3ff', d: '#9479d6', t: 5.8, delay: 0.2 },
  { side: 'right', x: '12%', y: '48%', w: 46, c: '#ffb3d1', d: '#e47aa5', t: 5.3, delay: 0.45 },
  { side: 'right', x: '6%', y: '66%', w: 42, c: '#b8f2d8', d: '#74c9a4', t: 6.3, delay: 0.3, desktop: true },
  { side: 'right', x: '17%', y: '18%', w: 38, c: '#ffd98a', d: '#e5aa52', t: 6.9, delay: 0.6, desktop: true },
];

export function Balloons() {
  const isMobile = useIsMobile();
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {BALLOONS.filter((b) => !isMobile || !b.desktop).map((b, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ [b.side]: b.x, top: b.y }}
          initial={{ y: 400, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.4, delay: b.delay, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="balloon"
            style={{ '--bw': `${isMobile ? b.w * 0.72 : b.w}px`, '--bc': b.c, '--bd': b.d, animationDuration: `${b.t}s` }}
          />
        </motion.div>
      ))}
    </div>
  );
}

const SPARKS = [
  [12, 30, 16, 0],
  [86, 22, 20, 0.8],
  [24, 62, 12, 1.6],
  [78, 58, 14, 0.4],
  [50, 14, 12, 2.2],
  [36, 40, 10, 1.2],
  [66, 38, 12, 2.6],
  [92, 74, 10, 1.9],
  [6, 80, 12, 0.6],
];

export function Sparkles() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {SPARKS.map(([x, y, s, d], i) => (
        <span key={i} className="sparkle" style={{ left: `${x}%`, top: `${y}%`, fontSize: s, animationDelay: `${d}s` }}>
          ✦
        </span>
      ))}
    </div>
  );
}
