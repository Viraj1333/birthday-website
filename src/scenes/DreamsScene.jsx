import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles as SparklesIcon } from 'lucide-react';
import config from '../config/birthday.config';
import ChapterHeading from '../components/ui/ChapterHeading';
import Clouds from '../components/effects/Clouds';
import Fireflies from '../components/effects/Fireflies';
import StarField from '../components/effects/StarField';
import Photo from '../components/ui/Photo';
import WordReveal from '../components/ui/WordReveal';
import Butterfly, { BUTTERFLY_COLORS } from '../components/garden/Butterfly';
import FlowerGarden from '../components/garden/FlowerGarden';
import useIsMobile from '../hooks/useIsMobile';

const EASE = [0.22, 1, 0.36, 1];

// Where each wish butterfly flies (home) and where it rests once caught (on a flower) — % of the garden stage
const HOMES = [
  [20, 18],
  [76, 14],
  [50, 34],
  [16, 46],
  [84, 44],
  [36, 12],
  [64, 26],
];
const RESTS = [
  [14, 76],
  [32, 84],
  [50, 74],
  [68, 82],
  [86, 75],
  [24, 90],
  [76, 90],
];
const ROAMS = [
  { x: [0, 50, -30, 40, 0], y: [0, -30, 18, -22, 0], d: 9 },
  { x: [0, -45, 25, -35, 0], y: [0, 20, -28, 12, 0], d: 10 },
  { x: [0, 35, -50, 20, 0], y: [0, -25, -8, 22, 0], d: 8.5 },
  { x: [0, 40, 60, 10, 0], y: [0, -20, 10, -26, 0], d: 11 },
  { x: [0, -55, -20, -40, 0], y: [0, -18, 20, -8, 0], d: 9.5 },
];

const normalize = (w) => (typeof w === 'string' ? { text: w, photos: [] } : { photos: [], ...w });

/* ---------------- A wish butterfly in the garden ---------------- */
function WishButterfly({ index, caught, onTap, mobile }) {
  const home = HOMES[index % HOMES.length];
  const rest = RESTS[index % RESTS.length];
  const pos = caught ? rest : home;
  const roam = ROAMS[index % ROAMS.length];
  const k = mobile ? 0.55 : 1;
  const colors = BUTTERFLY_COLORS[index % BUTTERFLY_COLORS.length];

  return (
    <motion.div
      className="absolute z-10"
      initial={false}
      animate={{ left: `${pos[0]}%`, top: `${pos[1]}%` }}
      transition={{ duration: 2, ease: [0.45, 0, 0.25, 1] }}
    >
      <div className="-translate-x-1/2 -translate-y-1/2">
        <motion.button
          type="button"
          onClick={onTap}
          aria-label={caught ? 'See this wish again' : 'Catch a wish butterfly'}
          className="relative flex items-center justify-center p-3"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={
            caught
              ? { opacity: 1, scale: 0.8, x: 0, y: [0, -4, 0], rotate: 0 }
              : { opacity: 1, scale: 1, x: roam.x.map((v) => v * k), y: roam.y.map((v) => v * k), rotate: [0, 10, -8, 6, 0] }
          }
          transition={
            caught
              ? { x: { duration: 0.6 }, rotate: { duration: 0.6 }, scale: { duration: 0.8 }, y: { duration: 3, repeat: Infinity, ease: 'easeInOut' } }
              : {
                  opacity: { duration: 0.8, delay: 0.3 + index * 0.2 },
                  scale: { duration: 0.8, delay: 0.3 + index * 0.2 },
                  default: { duration: roam.d, repeat: Infinity, ease: 'easeInOut' },
                }
          }
          whileHover={{ scale: caught ? 0.95 : 1.18 }}
          whileTap={{ scale: 0.88 }}
        >
          {!caught && (
            <span className="absolute inset-0 m-auto h-16 w-16 animate-ping rounded-full border border-white/60 [animation-duration:2.3s]" />
          )}
          <span
            className="pointer-events-none absolute inset-0 m-auto h-20 w-20 rounded-full"
            style={{ background: `radial-gradient(closest-side, ${colors[1]}66, transparent)` }}
          />
          <Butterfly colors={colors} size={mobile ? 48 : 62} flap={caught ? 1.1 : 0.26} />
        </motion.button>
      </div>
    </motion.div>
  );
}

/* ---------------- The memory that appears when a butterfly is caught ---------------- */
const LAYOUTS = {
  1: [{ l: 28, r: -2, z: 2, s: 1.05 }],
  2: [
    { l: 8, r: -7, z: 1 },
    { l: 48, r: 6, z: 2 },
  ],
  // left, centre (on top), right — in the order listed in the config
  3: [
    { l: 2, r: -10, z: 1 },
    { l: 28, r: 2, z: 3, s: 1.06 },
    { l: 54, r: 9, z: 1 },
  ],
};

function WishMoment({ wish, index, caughtCount, total, onClose }) {
  const { dreams } = config;
  const photos = wish.photos.slice(0, 3);
  const layout = LAYOUTS[photos.length] ?? [];
  const isLast = caughtCount === total;
  const colors = BUTTERFLY_COLORS[index % BUTTERFLY_COLORS.length];
  const textDelay = 0.6 + photos.length * 0.25 + 0.4;

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[85] overflow-y-auto"
      style={{ background: 'radial-gradient(ellipse at 50% 40%, rgba(70,40,100,0.9), rgba(16,10,36,0.96))' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="A wish"
    >
      <div className="flex min-h-full flex-col items-center justify-center px-4 py-14">
        <div className="relative w-full max-w-xl text-center" onClick={(e) => e.stopPropagation()}>
          {/* the butterfly arrives */}
          <motion.div
            className="mx-auto mb-3 w-fit"
            initial={{ y: 160, x: -60, scale: 0.4, opacity: 0, rotate: -20 }}
            animate={{ y: 0, x: 0, scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            <Butterfly colors={colors} size={64} flap={0.3} />
          </motion.div>

          {/* photo collage */}
          {photos.length > 0 && (
            <div className="relative mx-auto h-[min(46svh,330px)] w-full max-w-[440px] sm:h-[360px]">
              {photos.map((src, k) => {
                const L = layout[k];
                return (
                  <motion.div
                    key={src + k}
                    className="absolute top-[4%] w-[44%]"
                    style={{ left: `${L.l}%`, zIndex: L.z }}
                    initial={{ opacity: 0, y: 90, scale: 0.3, rotate: 0 }}
                    animate={{ opacity: 1, y: 0, scale: L.s ?? 1, rotate: L.r }}
                    transition={{ delay: 0.6 + k * 0.25, type: 'spring', stiffness: 110, damping: 14 }}
                  >
                    <div className="polaroid !pb-0">
                      <div className="relative aspect-[4/5] overflow-hidden bg-[#f3e6ee]">
                        <Photo src={src} alt="" index={k} hint={false} />
                      </div>
                      <div className="flex h-7 items-center justify-center text-[0.7rem] text-[#c06b97]">♥</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          <WordReveal
            text={wish.text}
            inView={false}
            delay={textDelay}
            stagger={0.09}
            duration={1}
            className="mx-auto mt-4 max-w-lg font-display text-[1.9rem] italic leading-snug text-cream text-glow sm:text-4xl"
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: textDelay + 1, duration: 0.8 }}
            className="mt-7 flex flex-col items-center gap-3"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
              {caughtCount} / {total} {dreams.counter}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="relative inline-flex items-center gap-2 rounded-full px-7 py-3 font-semibold text-[#2a1640]"
            >
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ffe1a1] via-[#ffc8de] to-[#d9c6ff] shadow-[0_0_30px_rgba(255,200,220,0.45)]" />
              <SparklesIcon size={17} className="relative" />
              <span className="relative">{isLast ? dreams.lastButton : dreams.continueButton}</span>
            </button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------------- Scene ---------------- */
export default function DreamsScene() {
  const { dreams } = config;
  const wishes = (dreams.wishes ?? []).map(normalize);
  const mobile = useIsMobile();
  const [caught, setCaught] = useState([]);
  const [open, setOpen] = useState(null);
  const allDone = wishes.length > 0 && caught.length === wishes.length;

  const tap = (i) => {
    setCaught((c) => (c.includes(i) ? c : [...c, i]));
    setOpen(i);
  };

  return (
    <section id="dreams" className="relative overflow-hidden bg-[#24163f]">
      <div
        className="relative"
        style={{
          background: 'linear-gradient(180deg, #8a7cc8 0%, #a48cd2 14%, #c99bcd 32%, #f0a9b9 52%, #ffc39b 72%, #ffd9a6 100%)',
        }}
      >
      <StarField
        count={50}
        seed={44}
        shooting={false}
        style={{ maskImage: 'linear-gradient(#000 0%, transparent 25%)', WebkitMaskImage: 'linear-gradient(#000 0%, transparent 25%)' }}
      />

      <div className="relative z-10 px-5 pt-24 sm:pt-32">
        <ChapterHeading chapter={dreams.chapter} title={dreams.heading} subtitle={dreams.subtitle} />
        <div className="mt-6 flex flex-col items-center gap-1 text-center">
          <motion.p
            animate={{ opacity: allDone ? 1 : [0.6, 1, 0.6] }}
            transition={{ duration: 2.6, repeat: allDone ? 0 : Infinity }}
            className="font-display text-lg italic text-cream text-soft-shadow sm:text-xl"
          >
            {allDone ? dreams.allReleased : dreams.hint}
          </motion.p>
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-white/80 text-soft-shadow">
            {caught.length} / {wishes.length} {dreams.counter}
          </p>
        </div>
      </div>

      {/* The garden stage */}
      <div className="relative mt-2 h-[72svh] max-h-[820px] min-h-[520px]">
        <div
          className="glow-pulse pointer-events-none absolute bottom-[40%] left-1/2 h-56 w-56 -translate-x-1/2 rounded-full sm:h-72 sm:w-72"
          style={{ background: 'radial-gradient(circle, #fff6d8 0%, #ffd79a 35%, rgba(255,190,140,0.4) 55%, transparent 72%)' }}
        />
        <Clouds count={4} seed={27} top="#ffe6f0" bottom="#e9a3c2" opacity={0.5} minTop={4} maxTop={35} speed={0.8} />
        <FlowerGarden className="absolute inset-x-0 bottom-0 h-[50%] w-full" />
        <Fireflies count={22} seed={51} className="absolute inset-x-0 bottom-0 h-[55%]" />

        {/* decorative butterflies drifting through */}
        {[
          { top: '22%', d: 30, delay: 0, c: 1, s: 26 },
          { top: '58%', d: 36, delay: -14, c: 2, s: 22 },
          { top: '40%', d: 42, delay: -27, c: 3, s: 20 },
        ].map((b, i) => (
          <div
            key={i}
            className="drift-path pointer-events-none absolute -left-[8%] opacity-80"
            style={{ top: b.top, animationDuration: `${b.d}s`, animationDelay: `${b.delay}s` }}
          >
            <Butterfly colors={BUTTERFLY_COLORS[b.c]} size={b.s} flap={0.22} glow={false} />
          </div>
        ))}

        {wishes.map((_, i) => (
          <WishButterfly key={i} index={i} caught={caught.includes(i)} onTap={() => tap(i)} mobile={mobile} />
        ))}
      </div>
      </div>

      {/* Wishes collected so far */}
      <div className="relative z-10 bg-[#24163f] px-5 pb-10 pt-4">
        <ul className="mx-auto flex max-w-2xl flex-col items-center gap-3">
          <AnimatePresence>
            {caught.map((wi) => (
              <motion.li
                key={wi}
                layout
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2"
              >
                <Butterfly colors={BUTTERFLY_COLORS[wi % BUTTERFLY_COLORS.length]} size={26} flap={1.2} glow={false} />
                <span className="font-display text-base italic text-cream/90 sm:text-lg">{wishes[wi].text}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <AnimatePresence>
          {allDone && open === null && (
            <motion.p
              initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.4, delay: 0.4, ease: EASE }}
              className="text-shimmer mx-auto mt-8 max-w-xl text-center font-script text-3xl font-bold sm:text-4xl"
            >
              {dreams.allReleased}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open !== null && (
              <WishMoment
                key={open}
                wish={wishes[open]}
                index={open}
                caughtCount={caught.length}
                total={wishes.length}
                onClose={() => setOpen(null)}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
