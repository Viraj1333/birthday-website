import { useCallback, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Plane, RotateCcw } from 'lucide-react';
import config from '../config/birthday.config';
import { originFrom } from '../worlds';
import StarField from '../components/effects/StarField';
import SakuraBranch from '../components/ui/SakuraBranch';
import WordReveal from '../components/ui/WordReveal';
import { Lightbox } from './GalleryScene';

const EASE = [0.22, 1, 0.36, 1];
const TILTS = [-3, 2.5, -1.5, 3, -2.5, 2, -3.5];

function Fuji() {
  return (
    <svg
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-x-0 bottom-0 h-[max(30vh,170px)] w-full"
      aria-hidden
    >
      <defs>
        <linearGradient id="fujiBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a3a7c" />
          <stop offset="1" stopColor="#2a1a4a" />
        </linearGradient>
      </defs>
      <path d="M0 420 L0 340 C 220 330 400 300 540 245 L670 120 C 700 96 740 96 770 120 L900 245 C 1040 300 1220 330 1440 340 L1440 420 Z" fill="url(#fujiBody)" />
      <path d="M670 120 C 700 96 740 96 770 120 L806 156 L782 148 L758 166 L734 146 L710 170 L688 150 L636 156 Z" fill="#f8eef8" />
      <path d="M0 420 L0 370 C 180 350 360 380 560 362 C 760 344 960 384 1160 360 C 1300 346 1390 356 1440 352 L1440 420 Z" fill="#24163f" />
      {/* a little torii on the hill */}
      <g transform="translate(210 318)" fill="#e2564f">
        <rect x="-34" y="0" width="68" height="6" rx="2" />
        <rect x="-28" y="12" width="56" height="4" />
        <rect x="-22" y="4" width="5" height="46" />
        <rect x="17" y="4" width="5" height="46" />
      </g>
      {/* blossom trees */}
      {[
        [1120, 340, 34],
        [1190, 352, 26],
        [80, 356, 28],
      ].map(([x, y, r], i) => (
        <g key={i}>
          <rect x={x - 3} y={y} width="6" height="40" fill="#24163f" />
          <circle cx={x} cy={y - 4} r={r} fill="#f4a6c4" opacity="0.85" />
          <circle cx={x - r * 0.6} cy={y + 4} r={r * 0.7} fill="#f7b8d4" opacity="0.85" />
          <circle cx={x + r * 0.6} cy={y + 2} r={r * 0.7} fill="#efa0bf" opacity="0.85" />
        </g>
      ))}
    </svg>
  );
}

function Postcard({ p, index, onOpen }) {
  const tilt = TILTS[index % TILTS.length];
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(index)}
      className="group relative mb-8 block w-full break-inside-avoid rounded-[4px] bg-[#fffaf3] p-3 pb-4 text-left shadow-[0_18px_40px_-18px_rgba(90,40,90,0.55)] transition-shadow duration-500 hover:shadow-[0_26px_50px_-16px_rgba(200,90,150,0.55),0_0_30px_rgba(255,190,225,0.6)]"
      initial={{ opacity: 0, y: 50, rotate: tilt * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.12, ease: EASE }}
      whileHover={{ rotate: 0, y: -8, scale: 1.02 }}
      aria-label={`Open photo: ${p.place}`}
    >
      <div className="relative overflow-hidden rounded-[2px] bg-[#f3e6ee]">
        <img
          src={p.src}
          alt={p.place}
          width={p.w}
          height={p.h}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="block h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
        />
        {/* stamp */}
        <div className="absolute right-2 top-2 flex h-[4.2rem] w-[3.4rem] flex-col items-center justify-center rounded-[2px] border-2 border-dashed border-[#e6c7d4] bg-[#fffaf3] shadow-md">
          <span className="block h-4 w-4 rounded-full bg-[#e2564f]" />
          <span className="mt-1 font-display text-sm font-bold text-[#3d1f4e]">{p.jp}</span>
        </div>
        {/* postmark */}
        <div className="pointer-events-none absolute bottom-3 left-3 flex h-16 w-16 rotate-[-14deg] items-center justify-center rounded-full border-2 border-[#c0392b]/60 text-center text-[0.5rem] font-bold uppercase leading-tight tracking-[0.15em] text-[#c0392b]/70">
          Japan
          <br />✦ {config.name} ✦
        </div>
      </div>
      <div className="flex items-end justify-between gap-3 px-1 pt-3">
        <div>
          <p className="font-display text-xl font-semibold leading-tight text-[#3d1f4e]">{p.place}</p>
          <p className="font-hand text-xl leading-tight text-[#8a5a8f]">{p.caption}</p>
        </div>
        <span className="font-display text-3xl font-bold text-[#e2564f]/80">{p.jp}</span>
      </div>
    </motion.button>
  );
}

export default function JapanScene({ onBack, onReplay }) {
  const { japan } = config;
  const photos = japan.photos ?? [];
  const lightboxPhotos = photos.map((p) => ({ src: p.src, caption: `${p.place} · ${p.jp}` }));
  const [open, setOpen] = useState(null);
  const [dir, setDir] = useState(1);
  const nav = useCallback(
    (d) => {
      setDir(d);
      setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length));
    },
    [photos.length],
  );
  const close = useCallback(() => setOpen(null), []);

  return (
    <div id="japan">
      {/* Hero */}
      <section
        className="relative flex min-h-[100svh] flex-col items-center overflow-hidden px-5 pb-[max(32vh,190px)] pt-28 text-center sm:pt-32"
        style={{ background: 'linear-gradient(180deg, #1f1640 0%, #43296a 28%, #9a527f 52%, #ec8c90 72%, #ffc9a8 100%)' }}
      >
        <StarField
          count={70}
          seed={123}
          style={{ maskImage: 'linear-gradient(#000 0%, transparent 45%)', WebkitMaskImage: 'linear-gradient(#000 0%, transparent 45%)' }}
        />
        <SakuraBranch className="pointer-events-none absolute -left-6 top-0 w-44 opacity-90 sm:w-72" />
        <SakuraBranch className="pointer-events-none absolute -right-6 top-6 w-40 -scale-x-100 opacity-85 sm:w-64" />

        {/* the rising sun */}
        <div
          className="glow-pulse pointer-events-none absolute bottom-[12vh] left-1/2 h-[56vmin] w-[56vmin] -translate-x-1/2 rounded-full"
          style={{
            background: 'radial-gradient(circle, #ff8a8a 0%, #ff9a86 45%, rgba(255,160,140,0.35) 62%, transparent 72%)',
          }}
        />
        <Fuji />

        {/* a plane crossing the sky */}
        <motion.div
          className="pointer-events-none absolute left-0 top-[22%] flex items-center"
          initial={{ x: '-15vw' }}
          animate={{ x: ['-15vw', '110vw'], y: [0, -30, 10, -20] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear', delay: 1 }}
          aria-hidden
        >
          <span className="h-[2px] w-32 rounded-full bg-gradient-to-r from-transparent to-white/70" />
          <Plane size={26} className="rotate-45 fill-white text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
        </motion.div>

        <div className="relative z-10 max-w-3xl">
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.38em' }}
            transition={{ duration: 1.6, delay: 0.3 }}
            className="text-[0.68rem] font-semibold uppercase text-amber-100/85 sm:text-xs"
          >
            ✈ {japan.kicker} ✈
          </motion.p>
          <motion.p
            initial={{ opacity: 0, scale: 0.8, filter: 'blur(12px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.6, delay: 0.5, ease: EASE }}
            className="text-shimmer mt-4 font-display text-7xl font-bold leading-none tracking-[0.12em] sm:text-9xl"
          >
            日本
          </motion.p>
          <WordReveal
            as="h1"
            text={japan.heading}
            inView={false}
            delay={1.2}
            stagger={0.08}
            className="mt-5 font-display text-[2.1rem] font-semibold leading-[1.12] text-cream text-glow sm:text-5xl md:text-6xl"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.6 }}
            className="mx-auto mt-5 max-w-xl font-display text-lg italic text-pink-50/90 text-soft-shadow sm:text-xl"
          >
            {japan.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Postcards */}
      <section
        className="relative overflow-hidden px-4 pb-20 pt-20 sm:px-8"
        style={{ background: 'linear-gradient(180deg, #24163f 0%, #3a2758 6%, #f3d2df 22%, #fdeef2 55%, #f3e6f7 100%)' }}
      >
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.38em] text-[#8a5a8f] sm:text-xs">✦ {japan.galleryKicker} ✦</p>
        </div>
        <div className="relative z-10 mx-auto mt-12 max-w-6xl columns-1 gap-8 sm:columns-2 lg:columns-3">
          {photos.map((p, i) => (
            <Postcard key={p.src} p={p} index={i} onOpen={setOpen} />
          ))}
        </div>

        {/* closing */}
        <div className="relative z-10 mx-auto mt-16 max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="font-script text-4xl font-bold text-[#8a3f73] sm:text-5xl"
          >
            {japan.closing}
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-3 font-display text-xl italic text-[#6b4a78]"
          >
            {japan.closingSub}
          </motion.p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={(e) => onBack(originFrom(e))}
              className="inline-flex items-center gap-2 rounded-full border border-[#8a5a8f]/40 px-6 py-3 text-sm font-semibold text-[#5a3466] transition hover:bg-white/50"
            >
              <ArrowLeft size={16} /> {japan.backButton}
            </button>
            <button
              type="button"
              onClick={onReplay}
              className="relative inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-[#2a1640]"
            >
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ffe1a1] via-[#ffc8de] to-[#d9c6ff] shadow-[0_0_30px_rgba(255,200,220,0.5)]" />
              <RotateCcw size={17} className="relative" />
              <span className="relative">{config.finale.replayButton}</span>
            </button>
          </div>
        </div>
      </section>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open !== null && <Lightbox photos={lightboxPhotos} index={open} dir={dir} onClose={close} onNav={nav} />}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
