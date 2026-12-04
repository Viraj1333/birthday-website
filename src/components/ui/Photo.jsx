import { useEffect, useId, useRef, useState } from 'react';

const PALETTES = [
  { sky: ['#ffd6e8', '#c9b6f2'], sun: '#fff4d6', hill1: '#b79ad9', hill2: '#8f74c4', fig: '#5b3f8a', sunX: 290 },
  { sky: ['#bfe0ff', '#ffd9ec'], sun: '#ffffff', hill1: '#9ccbe8', hill2: '#7aa9d6', fig: '#3f5f8a', sunX: 110 },
  { sky: ['#ffe2c4', '#f7a8c4'], sun: '#fff1c9', hill1: '#e58fb0', hill2: '#c06b97', fig: '#6b2f5a', sunX: 250 },
  { sky: ['#2c2a5a', '#7b5ea7'], sun: '#fff6d8', hill1: '#4c3d80', hill2: '#33285f', fig: '#1c1640', sunX: 300, night: true },
  { sky: ['#d7f2e8', '#ffe3ef'], sun: '#fffbe6', hill1: '#9fd8c2', hill2: '#7cbfa8', fig: '#2f6b5a', sunX: 130 },
  { sky: ['#e7d9ff', '#ffd2c2'], sun: '#fff0dc', hill1: '#c7a3d9', hill2: '#a07fc0', fig: '#4b2f6b', sunX: 200 },
];

const PETALS = [
  [60, 120, 20],
  [330, 90, -30],
  [80, 250, 50],
  [350, 230, 10],
  [210, 60, -60],
];

/** A soft illustrated stand-in shown until a real photo is added. */
export function PlaceholderArt({ index = 0, label, className = '' }) {
  const p = PALETTES[index % PALETTES.length];
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      role="img"
      aria-label="Placeholder illustration — add your photo"
    >
      <defs>
        <linearGradient id={`${uid}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset="1" stopColor={p.sky[1]} />
        </linearGradient>
        <radialGradient id={`${uid}g`}>
          <stop offset="0" stopColor={p.sun} stopOpacity="0.9" />
          <stop offset="1" stopColor={p.sun} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#${uid}s)`} />
      {p.night &&
        [
          [40, 60],
          [120, 120],
          [200, 40],
          [360, 160],
          [80, 200],
          [250, 140],
          [330, 60],
        ].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 2 ? 1.6 : 2.4} fill="#fff" opacity="0.85" />)}
      <circle cx={p.sunX} cy="190" r="120" fill={`url(#${uid}g)`} />
      <circle cx={p.sunX} cy="190" r="44" fill={p.sun} />
      <path d="M0 360 C 90 320 170 340 250 318 C 320 300 370 320 400 310 L400 500 L0 500Z" fill={p.hill1} />
      {/* Two siblings holding hands */}
      <g fill={p.fig}>
        <circle cx="178" cy="292" r="11" />
        <path d="M167 306 Q178 300 189 306 L192 346 L164 346 Z" />
        <circle cx="212" cy="306" r="8.5" />
        <path d="M204 317 Q212 312 220 317 L222 347 L202 347 Z" />
        <path d="M188 318 Q196 326 205 322" stroke={p.fig} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      </g>
      <path d="M0 410 C 110 380 200 400 290 385 C 340 377 380 384 400 380 L400 500 L0 500Z" fill={p.hill2} />
      {PETALS.map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y + 120} rx="7" ry="4.5" fill="#ffc2da" opacity="0.85" transform={`rotate(${r} ${x} ${y + 120})`} />
      ))}
      {label && (
        <text x="200" y="476" textAnchor="middle" fontSize="15" fill="#fff" opacity="0.8" fontFamily="Quicksand, sans-serif">
          add {label}
        </text>
      )}
    </svg>
  );
}

const fileName = (src) => (src ? src.split('/').pop() : null);

/**
 * Shows your photo; falls back to an illustrated placeholder if the file
 * isn't there yet. `fit="contain"` shows the full image (used in fullscreen).
 */
export default function Photo({
  src,
  alt = '',
  index = 0,
  className = '',
  fit = 'cover',
  focus = 'center 30%',
  placeholderClassName,
  hint = true,
}) {
  const [failed, setFailed] = useState(!src);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    setFailed(!src);
    // A cached image may already be loaded before this runs — don't hide it again.
    const img = imgRef.current;
    setLoaded(Boolean(img && img.complete && img.naturalWidth));
  }, [src]);

  if (failed) {
    return (
      <PlaceholderArt
        index={index}
        label={hint ? fileName(src) : null}
        className={placeholderClassName ?? `${className} h-full w-full`}
      />
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      onLoad={() => setLoaded(true)}
      style={fit === 'cover' ? { objectPosition: focus } : undefined}
      className={`${className} ${fit === 'cover' ? 'h-full w-full object-cover' : 'object-contain'} transition-opacity duration-700 ${
        loaded ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
}
