import { AnimatePresence, motion } from 'framer-motion';

function dripPath(x0, x1, y, seed = 1) {
  let d = `M${x0} ${y + 8} Q${x0} ${y - 2} ${x0 + 9} ${y - 2} L${x1 - 9} ${y - 2} Q${x1} ${y - 2} ${x1} ${y + 8}`;
  const n = Math.max(4, Math.round((x1 - x0) / 20));
  const step = (x1 - x0) / n;
  for (let i = n; i > 0; i -= 1) {
    const xa = x0 + i * step;
    const xb = xa - step;
    const mid = (xa + xb) / 2;
    const len = 6 + (((i + seed) * 7) % 4) * 6;
    d += ` Q${xa} ${y + 8 + len} ${mid} ${y + 8 + len} Q${xb} ${y + 8 + len} ${xb} ${y + 8}`;
  }
  return `${d} Z`;
}

function Pearls({ x0, x1, y, color = '#fff6fb', r = 3.2 }) {
  const n = Math.round((x1 - x0) / 13);
  return Array.from({ length: n + 1 }, (_, i) => (
    <circle key={i} cx={x0 + (i * (x1 - x0)) / n} cy={y} r={r} fill={color} opacity="0.95" />
  ));
}

/** Layered birthday cake with number candles (from the configured age). */
export default function Cake({ age = 17, lit = true, blown = false }) {
  const digits = String(age).split('');
  const n = digits.length;
  const candleX = (i) => 160 + (i - (n - 1) / 2) * 40;

  return (
    <svg viewBox="0 0 320 340" className="h-auto w-full overflow-visible" role="img" aria-label={`Birthday cake with ${age} candles`}>
      <defs>
        <linearGradient id="tierA" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d6c3f7" />
          <stop offset="1" stopColor="#a68cdc" />
        </linearGradient>
        <linearGradient id="tierB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd0e3" />
          <stop offset="1" stopColor="#f39bc1" />
        </linearGradient>
        <linearGradient id="tierC" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6e6" />
          <stop offset="1" stopColor="#f6d9b8" />
        </linearGradient>
        <linearGradient id="goldNum" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff4cf" />
          <stop offset="0.5" stopColor="#ffd98a" />
          <stop offset="1" stopColor="#f0a85e" />
        </linearGradient>
        <radialGradient id="flameGlow">
          <stop offset="0" stopColor="#fff3c4" stopOpacity="0.95" />
          <stop offset="0.4" stopColor="#ffc46b" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ff9a5a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="flameGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ff8a3d" />
          <stop offset="0.45" stopColor="#ffd36b" />
          <stop offset="1" stopColor="#fffbe8" />
        </linearGradient>
        <linearGradient id="plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3d6" />
          <stop offset="1" stopColor="#e0bf86" />
        </linearGradient>
      </defs>

      {/* plate */}
      <ellipse cx="160" cy="318" rx="152" ry="17" fill="url(#plate)" />
      <ellipse cx="160" cy="314" rx="140" ry="11" fill="#fff8e8" opacity="0.6" />

      {/* bottom tier */}
      <rect x="38" y="222" width="244" height="94" rx="14" fill="url(#tierA)" />
      <path d={dripPath(38, 282, 222, 2)} fill="#fff3f8" />
      <rect x="38" y="282" width="244" height="12" fill="#f7a8c4" opacity="0.8" />
      <Pearls x0={46} x1={274} y={306} />
      {[70, 120, 200, 250].map((x, i) => (
        <text key={x} x={x} y={272} fontSize="16" textAnchor="middle" fill="#fff" opacity="0.85">
          {i % 2 ? '✦' : '♥'}
        </text>
      ))}

      {/* middle tier */}
      <rect x="70" y="154" width="180" height="76" rx="12" fill="url(#tierB)" />
      <path d={dripPath(70, 250, 154, 5)} fill="#fffaf3" />
      <Pearls x0={78} x1={242} y={222} color="#fff" r={2.8} />

      {/* top tier */}
      <rect x="100" y="98" width="120" height="64" rx="10" fill="url(#tierC)" />
      <path d={dripPath(100, 220, 98, 3)} fill="#f7a8c4" />
      <Pearls x0={108} x1={212} y={154} color="#f39bc1" r={2.4} />

      {/* number candles */}
      {digits.map((dg, i) => (
        <g key={i}>
          <line x1={candleX(i)} y1="50" x2={candleX(i)} y2="40" stroke="#5b4a3a" strokeWidth="2" strokeLinecap="round" />
          <text
            x={candleX(i)}
            y="100"
            fontSize="62"
            fontWeight="700"
            textAnchor="middle"
            fontFamily="Quicksand, sans-serif"
            fill="url(#goldNum)"
            stroke="#fff6dc"
            strokeWidth="1.5"
          >
            {dg}
          </text>
        </g>
      ))}

      {/* flames */}
      {digits.map((_, i) => (
        <motion.g
          key={`f${i}`}
          initial={false}
          animate={lit ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: lit ? 0.5 : 0.35 }}
          style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
        >
          <circle className="flame-glow" cx={candleX(i)} cy="26" r="26" fill="url(#flameGlow)" />
          <path
            className="flame"
            d={`M${candleX(i)} 6 C ${candleX(i) + 9} 18 ${candleX(i) + 8} 34 ${candleX(i)} 40 C ${candleX(i) - 8} 34 ${candleX(i) - 9} 18 ${candleX(i)} 6 Z`}
            fill="url(#flameGrad)"
          />
        </motion.g>
      ))}

      {/* smoke after blowing */}
      <AnimatePresence>
        {blown &&
          digits.map((_, i) => (
            <motion.path
              key={`s${i}`}
              d={`M${candleX(i)} 38 C ${candleX(i) - 8} 26 ${candleX(i) + 8} 16 ${candleX(i)} 4 C ${candleX(i) - 6} -8 ${candleX(i) + 6} -18 ${candleX(i)} -28`}
              stroke="#e8e0f0"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: [0, 0.6, 0], y: -24 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.4, ease: 'easeOut' }}
            />
          ))}
      </AnimatePresence>
    </svg>
  );
}
