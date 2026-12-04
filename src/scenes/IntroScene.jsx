import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import config from '../config/birthday.config';
import { formatDate } from '../lib/random';
import StarField from '../components/effects/StarField';
import Moon from '../components/effects/Moon';
import Clouds from '../components/effects/Clouds';
import Petals from '../components/effects/Petals';
import Fireflies from '../components/effects/Fireflies';
import WordReveal from '../components/ui/WordReveal';

const EASE = [0.22, 1, 0.36, 1];

function Hills() {
  return (
    <svg
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[26vh] w-full sm:h-[30vh]"
      aria-hidden
    >
      <path d="M0 170 C 220 110 380 150 560 120 C 760 88 920 150 1120 118 C 1260 96 1360 110 1440 100 L1440 320 L0 320Z" fill="#1d1846" />
      <path d="M0 230 C 200 190 360 225 560 205 C 760 185 900 235 1100 212 C 1260 194 1380 206 1440 200 L1440 320 L0 320Z" fill="#141035" />
      <path d="M0 280 C 260 255 520 290 760 272 C 1000 254 1220 292 1440 270 L1440 320 L0 320Z" fill="#0c0a26" />
    </svg>
  );
}

export default function IntroScene({ onEnter }) {
  const { intro, birthdayDate } = config;
  const lines = intro.lines ?? [];
  const N = lines.length;
  const TITLE = N + 1;
  const BUTTON = N + 2;
  const [step, setStep] = useState(0);

  useEffect(() => {
    const plan = [];
    let t = 900;
    for (let i = 1; i <= N; i += 1) {
      plan.push([i, t]);
      t += 4300;
    }
    plan.push([TITLE, t]);
    plan.push([BUTTON, t + 1900]);
    const ids = plan.map(([s, ms]) => setTimeout(() => setStep((cur) => Math.max(cur, s)), ms));
    return () => ids.forEach(clearTimeout);
  }, [N, TITLE, BUTTON]);

  const skip = () => setStep((s) => (s < TITLE ? BUTTON : s));

  return (
    <motion.section
      key="intro"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(120% 80% at 70% 10%, #2a2163 0%, rgba(42,33,99,0) 55%), linear-gradient(180deg, #060619 0%, #0f0c33 45%, #241a52 78%, #3a2563 100%)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.12, filter: 'blur(12px)', transition: { duration: 1.4, ease: EASE } }}
      onClick={skip}
      aria-label="Introduction"
    >
      <StarField count={150} seed={3} />
      <Moon />
      <Clouds count={5} seed={9} top="#a99bdc" bottom="#4a3a86" opacity={0.28} minTop={18} maxTop={62} />
      <Hills />
      <Fireflies count={16} seed={31} className="absolute inset-x-0 bottom-0 h-[30vh]" />
      <Petals count={20} seed={4} className="absolute inset-0" />

      {/* Soft vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 45%, rgba(4,3,18,0.6) 100%)' }}
      />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center px-6 text-center">
        <AnimatePresence mode="wait">
          {step >= 1 && step <= N && (
            <motion.div
              key={`line-${step}`}
              exit={{ opacity: 0, y: -16, filter: 'blur(10px)', transition: { duration: 0.9 } }}
            >
              <WordReveal
                text={lines[step - 1]}
                inView={false}
                stagger={0.12}
                duration={1.1}
                className="font-display text-[1.9rem] italic leading-snug text-cream text-glow sm:text-4xl md:text-5xl"
              />
            </motion.div>
          )}

          {step >= TITLE && (
            <motion.div key="title" className="flex flex-col items-center">
              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.1em' }}
                animate={{ opacity: 1, letterSpacing: '0.45em' }}
                transition={{ duration: 2, ease: EASE }}
                className="mb-5 text-[0.7rem] font-semibold uppercase text-amber-100/80 sm:text-xs"
              >
                {formatDate(birthdayDate)}
              </motion.p>
              <WordReveal
                as="h1"
                text={intro.titleLine1}
                inView={false}
                stagger={0.14}
                duration={1.2}
                className="font-display text-4xl font-medium text-cream text-glow sm:text-6xl md:text-7xl"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.85, filter: 'blur(14px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 1.6, delay: 0.7, ease: EASE }}
                className="relative mt-1 sm:mt-2"
              >
                <span className="text-shimmer block px-4 pb-3 font-script text-7xl font-bold leading-[1.15] sm:text-8xl md:text-[9rem]">
                  {intro.titleLine2}
                </span>
                <motion.span
                  className="absolute -right-3 top-1 text-3xl sm:-right-6 sm:text-5xl"
                  animate={{ rotate: [0, 18, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  aria-hidden
                >
                  ✨
                </motion.span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {step >= BUTTON && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE }}
              onClick={(e) => {
                e.stopPropagation();
                onEnter();
              }}
              className="group relative mt-10 inline-flex items-center gap-3 rounded-full px-8 py-4 font-body text-base font-semibold text-[#2a1640] sm:text-lg"
            >
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ffd6e8] via-[#fff1d0] to-[#e3d4ff] shadow-[0_0_40px_rgba(255,200,230,0.55)] transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute -inset-1 animate-ping rounded-full border border-pink-200/40 [animation-duration:2.6s]" />
              <Sparkles size={20} className="relative" />
              <span className="relative">{intro.button}</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {step < TITLE && (
        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 2.5 }}
          onClick={(e) => {
            e.stopPropagation();
            skip();
          }}
          className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-white/70 hover:text-white"
        >
          tap to skip
        </motion.button>
      )}
    </motion.section>
  );
}
