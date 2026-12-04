function Blossom({ x, y, r = 9, rot = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy={-r * 0.62} rx={r * 0.48} ry={r * 0.66} fill="#ffc4da" transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.28} fill="#f27fa8" />
      <circle r={r * 0.12} fill="#fff1c9" />
    </g>
  );
}

/** Decorative cherry-blossom branch (for section corners). */
export default function SakuraBranch({ className = '' }) {
  return (
    <svg viewBox="0 0 320 170" className={className} aria-hidden>
      <path d="M-10 18 C 60 30 110 40 170 70 C 210 90 250 96 300 92" stroke="#6b4a5e" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M90 36 C 110 60 120 80 118 110" stroke="#6b4a5e" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M200 84 C 215 104 222 122 220 146" stroke="#6b4a5e" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M150 62 C 160 44 172 34 190 28" stroke="#6b4a5e" strokeWidth="3" fill="none" strokeLinecap="round" />
      <Blossom x={60} y={30} r={11} rot={10} />
      <Blossom x={118} y={112} r={10} rot={30} />
      <Blossom x={140} y={56} r={12} />
      <Blossom x={192} y={28} r={9} rot={40} />
      <Blossom x={222} y={148} r={10} rot={-20} />
      <Blossom x={250} y={96} r={12} rot={15} />
      <Blossom x={296} y={92} r={9} rot={-10} />
      <Blossom x={100} y={64} r={7} rot={50} />
      <circle cx="170" cy="82" r="4" fill="#f7a8c4" />
      <circle cx="35" cy="22" r="3.5" fill="#f7a8c4" />
      <circle cx="272" cy="86" r="4" fill="#f7a8c4" />
    </svg>
  );
}
