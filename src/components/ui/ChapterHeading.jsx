import { motion } from 'framer-motion';
import WordReveal from './WordReveal';

/** Cinematic section heading. tone="light" = light text on dark sky, "dark" = dark text on pastel sky. */
export default function ChapterHeading({ chapter, title, subtitle, tone = 'light', className = '' }) {
  const dark = tone === 'dark';
  return (
    <div className={`relative z-10 mx-auto max-w-3xl px-2 text-center ${className}`}>
      {chapter && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8 }}
          className={`mb-5 flex items-center justify-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.38em] sm:text-xs ${
            dark ? 'text-[#8a5a8f]' : 'text-amber-100/80'
          }`}
        >
          <span className="h-px w-8 bg-current opacity-50 sm:w-14" />
          <span>✦ {chapter} ✦</span>
          <span className="h-px w-8 bg-current opacity-50 sm:w-14" />
        </motion.div>
      )}
      <WordReveal
        as="h2"
        text={title}
        className={`font-display text-[2.4rem] font-semibold leading-[1.08] sm:text-5xl md:text-6xl ${
          dark ? 'text-[#3d1f4e]' : 'text-cream text-glow'
        }`}
      />
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1, delay: 0.5 }}
          className={`mx-auto mt-5 max-w-xl font-display text-lg italic leading-relaxed sm:text-xl md:text-2xl ${
            dark ? 'text-[#6b4a78]' : 'text-pink-100/85 text-soft-shadow'
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
