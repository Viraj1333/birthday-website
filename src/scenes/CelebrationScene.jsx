import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles as SparklesIcon } from 'lucide-react';
import config from '../config/birthday.config';
import StarField from '../components/effects/StarField';
import SkyCanvas from '../components/effects/SkyCanvas';
import Cake from '../components/celebration/Cake';
import { Balloons, Sparkles, StringLights } from '../components/celebration/Decorations';
import HeartCollage from '../components/celebration/HeartCollage';

const EASE = [0.22, 1, 0.36, 1];

function Title({ top, name }) {
  const words = top.split(' ');
  return (
    <h2 className="font-display font-bold leading-[1.02]" aria-label={`${top} ${name}`}>
      <span className="flex flex-wrap justify-center gap-x-3 sm:gap-x-5" aria-hidden>
        {words.map((w, i) => (
          <motion.span
            key={i}
            className="text-gold inline-block text-[2.1rem] tracking-[0.06em] sm:text-5xl md:text-6xl"
            initial={{ opacity: 0, y: 50, rotateX: -80, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1, delay: i * 0.18, ease: EASE }}
          >
            {w}
          </motion.span>
        ))}
      </span>
      <motion.span
        className="text-shimmer mt-1 block px-2 pb-2 text-[3.6rem] tracking-[0.08em] sm:text-7xl md:text-[6.5rem]"
        initial={{ opacity: 0, scale: 0.7, filter: 'blur(14px)' }}
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.4, delay: words.length * 0.18 + 0.1, ease: EASE }}
        aria-hidden
      >
        {name}
      </motion.span>
    </h2>
  );
}

export default function CelebrationScene() {
  const { celebration, age } = config;
  const [phase, setPhase] = useState('idle'); // idle | prompt | blown | star | done
  const [wished, setWished] = useState(false);
  const skyRef = useRef(null);
  const starRef = useRef(null);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const busy = phase === 'prompt' || phase === 'blown' || phase === 'star';
  const lit = phase === 'idle' || phase === 'prompt';

  const makeWish = () => {
    if (busy) return;
    setPhase('prompt');
    timers.current.push(setTimeout(() => setPhase('blown'), 2600));
    timers.current.push(setTimeout(() => setPhase('star'), 3400));
  };

  const starArrived = () => {
    const el = starRef.current;
    if (el && skyRef.current) {
      const r = el.getBoundingClientRect();
      skyRef.current.heartAt(r.left + r.width / 2, r.top + r.height / 2);
    }
    skyRef.current?.burst(7);
    timers.current.push(setTimeout(() => skyRef.current?.confetti(), 350));
    setPhase('done');
    setWished(true);
  };

  return (
    <section
      id="celebrate"
      className="relative min-h-[100svh] overflow-hidden px-4 pb-24 pt-32 sm:pt-40"
      style={{
        background:
          'radial-gradient(60% 40% at 50% 62%, rgba(255,170,210,0.18), transparent 70%), linear-gradient(180deg, #24163f 0%, #150e30 30%, #1a1238 70%, #2a1a4a 100%)',
      }}
    >
      <StarField count={120} seed={77} />
      <SkyCanvas ref={skyRef} autoFire className="z-[1]" />
      <StringLights />
      <Balloons />
      <Sparkles />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-6 flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.38em] text-amber-100/80 sm:text-xs"
        >
          <span className="h-px w-8 bg-current opacity-50 sm:w-14" /> ✦ {celebration.chapter} ✦
          <span className="h-px w-8 bg-current opacity-50 sm:w-14" />
        </motion.p>

        <Title top={celebration.titleTop} name={celebration.titleName} />

        {/* Cake */}
        <motion.div
          className="relative mt-8 w-[min(76vw,340px)] sm:mt-10"
          initial={{ opacity: 0, y: 60, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
        >
          <div
            className="glow-pulse pointer-events-none absolute -inset-16"
            style={{ background: 'radial-gradient(closest-side, rgba(255,205,150,0.32), rgba(255,170,210,0.12) 55%, transparent)' }}
          />
          <div className="float-slow relative">
            <Cake age={age} lit={lit} blown={!lit} />
          </div>

          {/* The wish star */}
          <AnimatePresence>
            {phase === 'star' && (
              <motion.div
                ref={starRef}
                className="pointer-events-none absolute left-1/2 top-[6%] z-20 -ml-4 h-8 w-8"
                initial={{ y: 0, x: 0, scale: 0.4, opacity: 0 }}
                animate={{ y: '-62vh', x: [0, 40, -30, 0], scale: [0.4, 1.3, 1, 0.8], opacity: [0, 1, 1, 1] }}
                exit={{ opacity: 0, scale: 2.4, transition: { duration: 0.4 } }}
                transition={{ duration: 1.9, ease: [0.45, 0, 0.2, 1] }}
                onAnimationComplete={starArrived}
              >
                <span className="absolute inset-0 rounded-full bg-[#fff6d8] shadow-[0_0_20px_8px_rgba(255,236,170,0.95),0_0_60px_20px_rgba(255,180,220,0.6)]" />
                <span className="absolute left-1/2 top-full h-28 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#fff6d8] to-transparent" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Wish prompt */}
        <div className="mt-6 h-9">
          <AnimatePresence mode="wait">
            {phase === 'prompt' && (
              <motion.p
                key="prompt"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.8 }}
                className="font-display text-xl italic text-pink-100 text-glow sm:text-2xl"
              >
                {celebration.wishPrompt}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <motion.button
          type="button"
          onClick={makeWish}
          disabled={busy}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.6 }}
          whileHover={busy ? undefined : { scale: 1.05 }}
          whileTap={busy ? undefined : { scale: 0.97 }}
          className="group relative mt-4 inline-flex items-center gap-2.5 rounded-full px-8 py-4 font-semibold text-[#2a1640] transition-opacity disabled:cursor-default disabled:opacity-50"
        >
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ffe1a1] via-[#ffc8de] to-[#d9c6ff] shadow-[0_0_40px_rgba(255,200,170,0.5)]" />
          <SparklesIcon size={18} className="relative" />
          <span className="relative">{wished ? celebration.againButton : celebration.button}</span>
        </motion.button>

        <AnimatePresence>
          {wished && (
            <motion.p
              initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.6, delay: 0.8, ease: EASE }}
              className="mx-auto mt-12 max-w-2xl font-display text-2xl italic leading-relaxed text-cream text-glow sm:text-3xl"
            >
              {celebration.finalMessage}
            </motion.p>
          )}
        </AnimatePresence>

        <HeartCollage />
      </div>
    </section>
  );
}
