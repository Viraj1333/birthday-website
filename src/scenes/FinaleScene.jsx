import { motion } from 'framer-motion';
import { ArrowLeft, Heart, RotateCcw } from 'lucide-react';
import config from '../config/birthday.config';
import { originFrom } from '../worlds';
import { formatDate } from '../lib/random';
import StarField from '../components/effects/StarField';
import Fireflies from '../components/effects/Fireflies';
import Photo from '../components/ui/Photo';
import WordReveal from '../components/ui/WordReveal';
import BoardingPass from '../components/japan/BoardingPass';

const EASE = [0.22, 1, 0.36, 1];

export default function FinaleScene({ onReplay, onBack, onTicket }) {
  const { finale, birthdayDate } = config;
  const landscape = finale.photoShape === 'landscape';

  const list = { hidden: {}, show: { transition: { staggerChildren: 0.9, delayChildren: 0.8 } } };
  const item = {
    hidden: { opacity: 0, y: 18, filter: 'blur(8px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.3, ease: EASE } },
  };

  return (
    <section
      id="finale"
      className="relative flex min-h-[100svh] flex-col overflow-hidden px-5 pb-10 pt-28 sm:pt-32"
      style={{
        background: 'linear-gradient(180deg, #2a1a4a 0%, #45296b 22%, #7d4a8c 44%, #c27a9c 62%, #f3b6a8 80%, #fbd3c0 100%)',
      }}
    >
      <StarField
        count={70}
        seed={90}
        shooting={false}
        style={{ maskImage: 'linear-gradient(#000 0%, transparent 50%)', WebkitMaskImage: 'linear-gradient(#000 0%, transparent 50%)' }}
      />
      {/* first light of dawn */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%]"
        style={{ background: 'radial-gradient(70% 70% at 50% 100%, rgba(255,228,190,0.75), rgba(255,190,200,0.2) 55%, transparent 75%)' }}
      />
      <Fireflies count={18} seed={63} colors={['#fff4cf', '#ffd6e8']} />

      <div className="relative z-10 mx-auto grid w-full max-w-5xl flex-1 items-center gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        {/* Photo of us */}
        <motion.figure
          initial={{ opacity: 0, y: 60, rotate: -8 }}
          whileInView={{ opacity: 1, y: 0, rotate: -3 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.4, ease: EASE }}
          className={`relative mx-auto ${landscape ? 'w-[min(88vw,480px)]' : 'w-[min(78vw,360px)]'}`}
        >
          <div
            className="glow-pulse pointer-events-none absolute -inset-10 rounded-full"
            style={{ background: 'radial-gradient(closest-side, rgba(255,214,232,0.45), transparent)' }}
          />
          <div className="polaroid float-slow relative">
            <span className="tape" />
            <div className={`relative overflow-hidden bg-[#f3e6ee] ${landscape ? 'aspect-[4/3]' : 'aspect-[4/5]'}`}>
              <Photo src={finale.photo} alt={finale.photoCaption} index={5} focus="center 35%" />
            </div>
            <figcaption className="py-3 text-center font-hand text-2xl text-[#5a3466]">{finale.photoCaption}</figcaption>
          </div>
          <Heart
            size={30}
            className="absolute -bottom-4 -right-3 fill-[#f48fb1] text-[#f48fb1] drop-shadow-[0_0_12px_rgba(255,160,200,0.9)]"
          />
        </motion.figure>

        {/* Words */}
        <div className="text-center md:text-left">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mb-4 text-[0.68rem] font-semibold uppercase tracking-[0.38em] text-amber-100/80 sm:text-xs"
          >
            ✦ {finale.chapter} ✦
          </motion.p>
          <WordReveal
            as="h2"
            text={finale.heading}
            stagger={0.15}
            className="font-display text-5xl font-semibold italic text-cream text-glow sm:text-6xl"
          />
          <motion.div variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="mt-7 space-y-5">
            {finale.lines.map((l, i) => (
              <motion.p key={i} variants={item} className="font-display text-xl leading-relaxed text-cream/95 text-soft-shadow sm:text-2xl">
                {l}
              </motion.p>
            ))}
            <motion.p variants={item} className="text-shimmer pt-2 font-script text-5xl font-bold sm:text-6xl">
              {finale.closing}
            </motion.p>
            <motion.div variants={item} className="flex flex-col items-center gap-3 pt-4 sm:flex-row md:justify-start">
              <button
                type="button"
                onClick={onReplay}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/40 bg-white/15 px-7 py-3.5 font-semibold text-white shadow-[0_10px_40px_-10px_rgba(80,20,80,0.6)] backdrop-blur-md transition hover:bg-white/25"
              >
                <RotateCcw size={18} className="transition-transform duration-700 group-hover:-rotate-[360deg]" />
                {finale.replayButton}
              </button>
              {onBack && (
                <button
                  type="button"
                  onClick={(e) => onBack(originFrom(e))}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/10"
                >
                  <ArrowLeft size={16} /> {config.hub.mapLabel}
                </button>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {onTicket && (
        <div className="relative z-10 mt-24 flex flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mb-6 text-center text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-[#5a2f5f] sm:text-xs"
          >
            ✦ {finale.ticketKicker} ✦
          </motion.p>
          <BoardingPass onOpen={onTicket} />
        </div>
      )}

      <footer className="relative z-10 mt-16 flex flex-col items-center gap-1 text-center text-sm text-[#5a2f4f]">
        <span className="flex items-center gap-2">
          {finale.footer} <Heart size={14} className="fill-[#c2457a] text-[#c2457a]" />
        </span>
        <span className="text-xs tracking-[0.25em] opacity-70">{formatDate(birthdayDate).toUpperCase()}</span>
      </footer>
    </section>
  );
}
