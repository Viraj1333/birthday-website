import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Star } from 'lucide-react';
import config from '../config/birthday.config';
import ChapterHeading from '../components/ui/ChapterHeading';
import Clouds from '../components/effects/Clouds';
import Photo from '../components/ui/Photo';

const EASE = [0.22, 1, 0.36, 1];

const FLOATING_STARS = [
  { l: '6%', t: '18%', s: 14, d: 0 },
  { l: '90%', t: '26%', s: 18, d: 1.2 },
  { l: '12%', t: '48%', s: 12, d: 2.1 },
  { l: '86%', t: '58%', s: 14, d: 0.6 },
  { l: '8%', t: '78%', s: 16, d: 1.7 },
  { l: '92%', t: '86%', s: 12, d: 2.6 },
];

function Milestone({ m, index }) {
  const left = index % 2 === 0;
  const rotate = left ? 2.5 : -2.5;

  const text = (
    <motion.div
      initial={{ opacity: 0, x: left ? -40 : 40, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1, ease: EASE }}
      className={`md:max-w-md ${left ? 'md:ml-auto md:text-right' : 'md:mr-auto'}`}
    >
      <span className="inline-block rounded-full bg-white/60 px-3.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#6a5aa8] shadow-sm">
        {m.when}
      </span>
      <h3 className="mt-3 font-display text-[1.75rem] font-semibold leading-tight text-[#2b2559] sm:text-3xl">{m.title}</h3>
      <p className="mt-2 text-[0.98rem] leading-relaxed text-[#3f3a6e] sm:text-base">{m.text}</p>
    </motion.div>
  );

  const photo = m.photo ? (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: rotate * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
      whileHover={{ rotate: 0, scale: 1.04 }}
      className={`polaroid relative w-full max-w-[260px] ${left ? 'md:mr-auto' : 'md:ml-auto'}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#e6ecfb]">
        <Photo src={m.photo} alt={m.title} index={index + 1} focus={m.focus} />
      </div>
      <p className="py-2 text-center font-hand text-xl text-[#4a3f7a]">{m.when}</p>
    </motion.div>
  ) : (
    <div />
  );

  return (
    <li className="relative grid grid-cols-1 gap-5 pl-14 md:grid-cols-2 md:gap-20 md:pl-0">
      {/* Star node on the line */}
      <motion.div
        initial={{ scale: 0, rotate: -90 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ type: 'spring', stiffness: 160, damping: 14 }}
        className="absolute left-[3px] top-1 flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-gradient-to-br from-[#fff5d6] to-[#ffc8de] shadow-[0_0_22px_rgba(255,214,150,0.9)] md:left-[calc(50%-18px)] md:top-6"
      >
        <Star size={16} className="fill-[#f5b971] text-[#f5b971]" />
      </motion.div>

      {left ? (
        <>
          {text}
          {photo}
        </>
      ) : (
        <>
          <div className="md:order-2">{text}</div>
          <div className="md:order-1">{photo}</div>
        </>
      )}
    </li>
  );
}

export default function TimelineScene() {
  const { timeline } = config;
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });

  return (
    <section
      id="story"
      className="relative overflow-hidden px-5 pb-32 pt-24 sm:px-8 sm:pt-28"
      style={{
        background: 'linear-gradient(180deg, #e3e6fb 0%, #d3e3fb 18%, #bcd3f5 50%, #a9bdee 80%, #8a7cc8 100%)',
      }}
    >
      <Clouds count={6} seed={14} top="#ffffff" bottom="#e4ecff" opacity={0.85} minTop={2} maxTop={85} minW={200} maxW={420} speed={1.3} />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(50% 30% at 50% 0%, rgba(255,255,255,0.65), transparent 70%)' }}
      />

      {FLOATING_STARS.map((s, i) => (
        <span
          key={i}
          className="sparkle hidden sm:block"
          style={{ left: s.l, top: s.t, fontSize: s.s, animationDelay: `${s.d}s`, color: '#fff7d6' }}
          aria-hidden
        >
          ✦
        </span>
      ))}

      <ChapterHeading chapter={timeline.chapter} title={timeline.heading} subtitle={timeline.subtitle} tone="dark" />

      <div className="relative z-10 mx-auto mt-16 max-w-5xl sm:mt-20">
        {/* the path */}
        <div className="absolute bottom-0 left-[20px] top-0 w-[2px] rounded-full bg-white/50 md:left-[calc(50%-1px)]" />
        <motion.div
          style={{ scaleY }}
          className="absolute bottom-0 left-[19.5px] top-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#ffe1a1] via-[#f7a8c4] to-[#b79bff] shadow-[0_0_14px_rgba(255,200,230,0.95)] md:left-[calc(50%-1.5px)]"
        />

        <ol ref={listRef} className="relative space-y-16 sm:space-y-24">
          {timeline.milestones.map((m, i) => (
            <Milestone key={i} m={m} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
