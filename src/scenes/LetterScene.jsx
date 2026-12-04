import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Heart, RotateCcw } from 'lucide-react';
import config from '../config/birthday.config';
import ChapterHeading from '../components/ui/ChapterHeading';
import StarField from '../components/effects/StarField';
import Fireflies from '../components/effects/Fireflies';
import SakuraBranch from '../components/ui/SakuraBranch';

const EASE = [0.22, 1, 0.36, 1];

function Envelope({ opening, onOpen, hint }) {
  return (
    <motion.div
      key="envelope"
      className="flex flex-col items-center"
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      exit={{ opacity: 0, y: 60, scale: 0.85, transition: { duration: 0.6 } }}
      transition={{ duration: 1.1, ease: EASE }}
    >
      <motion.button
        type="button"
        onClick={onOpen}
        disabled={opening}
        aria-label="Open the letter"
        className="relative block aspect-[1.55] w-[min(84vw,440px)] cursor-pointer [perspective:1200px]"
        animate={opening ? { y: 0 } : { y: [0, -10, 0] }}
        transition={opening ? { duration: 0.3 } : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={opening ? undefined : { scale: 1.03 }}
        whileTap={opening ? undefined : { scale: 0.98 }}
      >
        {/* warm lamp glow */}
        <div
          className="pointer-events-none absolute -inset-16 rounded-full"
          style={{ background: 'radial-gradient(closest-side, rgba(255,214,170,0.42), rgba(255,190,220,0.12) 60%, transparent)' }}
        />
        {/* back of envelope */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#e9c3d8] to-[#d6a9c6] shadow-[0_30px_60px_-20px_rgba(20,5,40,0.7)]" />

        {/* letter inside */}
        <motion.div
          className="absolute inset-x-[7%] bottom-[6%] top-[8%] z-[1] rounded-md bg-[#fff8ee] px-5 py-4 shadow-md"
          animate={opening ? { y: '-58%' } : { y: '0%' }}
          transition={{ delay: 0.55, duration: 1, ease: EASE }}
        >
          <p className="font-script text-xl text-[#7a4a7e] sm:text-2xl">Dear {config.name},</p>
          <div className="mt-3 space-y-2.5">
            {[90, 75, 85, 60].map((w, i) => (
              <div key={i} className="h-[3px] rounded bg-[#e8d3dd]" style={{ width: `${w}%` }} />
            ))}
          </div>
        </motion.div>

        {/* front pocket */}
        <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden rounded-xl">
          <div className="env-left absolute inset-0" />
          <div className="env-right absolute inset-0" />
          <div className="env-bottom absolute inset-0" />
        </div>

        {/* top flap */}
        <motion.div
          className="env-flap absolute inset-x-0 top-0 h-[56%] origin-top rounded-t-xl"
          initial={{ rotateX: 0, zIndex: 4 }}
          animate={opening ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 4 }}
          transition={{ rotateX: { duration: 0.75, ease: 'easeInOut' }, zIndex: { delay: opening ? 0.38 : 0, duration: 0 } }}
        />

        {/* wax seal */}
        <motion.div
          className="absolute left-[calc(50%-1.75rem)] top-[calc(56%-1.9rem)] z-[5] flex h-14 w-14 items-center justify-center rounded-full"
          style={{
            background: 'radial-gradient(circle at 35% 30%, #f7a3bf, #d3537f 60%, #a83463)',
            boxShadow: '0 4px 12px rgba(120,20,60,0.45), inset 0 -3px 6px rgba(0,0,0,0.2)',
          }}
          animate={opening ? { scale: 0, opacity: 0, rotate: -40 } : { scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Heart size={22} className="fill-[#ffe1ec] text-[#ffe1ec]" />
        </motion.div>
      </motion.button>

      <motion.p
        className="mt-10 font-display text-lg italic text-pink-100/85 text-soft-shadow"
        animate={{ opacity: opening ? 0 : [0.55, 1, 0.55] }}
        transition={{ duration: 2.6, repeat: opening ? 0 : Infinity }}
      >
        {hint}
      </motion.p>
    </motion.div>
  );
}

function Letter({ onFold }) {
  const { letter } = config;
  const container = { hidden: {}, show: { transition: { staggerChildren: 0.45, delayChildren: 0.7 } } };
  const item = {
    hidden: { opacity: 0, y: 14, filter: 'blur(6px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.1, ease: EASE } },
  };

  return (
    <motion.article
      key="letter"
      initial={{ opacity: 0, y: 80, scale: 0.9, rotateX: 14 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      exit={{ opacity: 0, y: 40, scale: 0.92, transition: { duration: 0.5 } }}
      transition={{ duration: 1.2, ease: EASE }}
      style={{ transformPerspective: 1000 }}
      className="letter-paper relative mx-auto w-[min(92vw,700px)] rounded-[6px] px-6 pb-10 pt-12 text-[#4a2d4f] sm:px-14 sm:pb-14 sm:pt-16"
    >
      <SakuraBranch className="pointer-events-none absolute -right-4 -top-6 w-36 rotate-[8deg] opacity-90 sm:-right-8 sm:w-48" />
      <div className="pointer-events-none absolute left-5 top-5 h-14 w-12 rotate-[-6deg] rounded-sm border-2 border-dashed border-[#e3b8cb] bg-[#fde8f0] sm:left-8 sm:top-8">
        <Heart size={18} className="m-auto mt-4 fill-[#f08db2] text-[#f08db2]" />
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="relative">
        <motion.p variants={item} className="mb-6 mt-6 font-script text-3xl font-semibold text-[#8a3f73] sm:mt-4 sm:text-4xl">
          {letter.greeting}
        </motion.p>
        {letter.paragraphs.map((p, i) => (
          <motion.p key={i} variants={item} className="mb-4 font-hand text-[1.45rem] leading-[1.45] sm:text-[1.7rem]">
            {p}
          </motion.p>
        ))}
        <motion.div variants={item} className="mt-8 text-right">
          <p className="font-hand text-2xl sm:text-[1.7rem]">{letter.closing}</p>
          <p className="font-script text-3xl font-semibold text-[#8a3f73] sm:text-4xl">{letter.signature}</p>
        </motion.div>
        <motion.div variants={item} className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onFold}
            className="inline-flex items-center gap-2 rounded-full border border-[#d9b3c7] px-4 py-2 text-sm font-medium text-[#8a5a8f] transition hover:bg-[#fbe7ef]"
          >
            <RotateCcw size={15} /> Fold the letter
          </button>
        </motion.div>
      </motion.div>
    </motion.article>
  );
}

export default function LetterScene({ onOpened, opened = false }) {
  const { letter } = config;
  const [state, setState] = useState(opened ? 'open' : 'closed'); // closed | opening | open
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const open = () => {
    if (state !== 'closed') return;
    setState('opening');
    timer.current = setTimeout(() => {
      setState('open');
      onOpened?.();
    }, 1700);
  };

  return (
    <section
      id="letter"
      className="relative flex min-h-[100svh] flex-col items-center overflow-hidden px-4 pb-28 pt-24 sm:pt-28"
      style={{
        background:
          'radial-gradient(60% 45% at 50% 58%, rgba(255,200,170,0.16), transparent 70%), linear-gradient(180deg, #0b0a24 0%, #1d1747 28%, #33255f 60%, #2a1a4a 100%)',
      }}
    >
      <StarField count={70} seed={12} shooting={false} style={{ maskImage: 'linear-gradient(#000 0%, transparent 55%)', WebkitMaskImage: 'linear-gradient(#000 0%, transparent 55%)' }} />
      <Fireflies count={18} seed={8} colors={['#ffe9a8', '#ffd6e8']} />

      <ChapterHeading chapter={letter.chapter} title={letter.heading} subtitle={letter.subheading} />

      <div className="relative z-10 mt-14 flex w-full justify-center sm:mt-16">
        <AnimatePresence mode="wait">
          {state === 'open' ? (
            <Letter key="letter" onFold={() => setState('closed')} />
          ) : (
            <Envelope key="envelope" opening={state === 'opening'} onOpen={open} hint={letter.tapHint} />
          )}
        </AnimatePresence>
      </div>

      {opened && (
        <motion.div
          className="absolute inset-x-0 bottom-6 z-10 flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <motion.a
            href="#finale"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('finale')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex flex-col items-center text-[0.65rem] uppercase tracking-[0.3em] text-amber-100/80"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            aria-label="Continue to one last thing"
          >
            <span>one last thing</span>
            <ChevronDown size={18} />
          </motion.a>
        </motion.div>
      )}
    </section>
  );
}
