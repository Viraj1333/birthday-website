import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Gift } from 'lucide-react';
import config from '../../config/birthday.config';
import { originFrom } from '../../worlds';

/** Floating "back to the map" button (top-left). */
export function BackButton({ onBack, label = config.hub.backButton }) {
  return (
    <motion.button
      type="button"
      onClick={(e) => onBack(originFrom(e))}
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.9, duration: 0.6 }}
      className="fixed left-4 top-4 z-[70] flex h-12 items-center gap-2 rounded-full border border-white/25 bg-[#1c1236]/55 px-4 text-sm font-semibold text-white shadow-[0_8px_30px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md transition hover:bg-[#2a1b4d]/70 sm:left-6 sm:top-6"
      aria-label={label === config.hub.backButton ? config.hub.mapLabel : label}
    >
      <ArrowLeft size={18} />
      {label}
    </motion.button>
  );
}

/** End-of-world navigation: go to the next door or back to the map. */
export function WorldFooter({ next, onNext, onBack, bg, tone = 'light' }) {
  const { hub } = config;
  const dark = tone === 'dark';
  const nextTitle = next === 'gift' ? hub.giftLabel : next ? `${hub.nextLabel}: ${hub.doors[next]?.title}` : null;

  return (
    <div className="relative flex flex-col items-center gap-4 px-5 pb-16 pt-6" style={{ background: bg }}>
      <span className={`h-px w-24 ${dark ? 'bg-[#8a5a8f]/40' : 'bg-white/30'}`} />
      <div className="flex flex-col items-center gap-3 sm:flex-row">
        {nextTitle && (
          <motion.button
            type="button"
            onClick={(e) => onNext(next, originFrom(e))}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="relative inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 font-semibold text-[#2a1640]"
          >
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ffe1a1] via-[#ffc8de] to-[#d9c6ff] shadow-[0_0_30px_rgba(255,200,200,0.45)]" />
            {next === 'gift' && <Gift size={18} className="relative" />}
            <span className="relative">{nextTitle}</span>
            {next !== 'gift' && <ArrowRight size={18} className="relative" />}
          </motion.button>
        )}
        <button
          type="button"
          onClick={(e) => onBack(originFrom(e))}
          className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition ${
            dark
              ? 'border-[#8a5a8f]/40 text-[#5a3466] hover:bg-white/40'
              : 'border-white/30 text-white/90 hover:bg-white/10'
          }`}
        >
          <ArrowLeft size={16} /> {hub.mapLabel}
        </button>
      </div>
    </div>
  );
}
