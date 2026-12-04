import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Cinematic "iris" transition: a circle of the next world's colours grows
 * from the click point, shows the chapter title, then fades away.
 */
export default function Iris({ x, y, background, label, tone = 'light', onCovered, onDone }) {
  const [phase, setPhase] = useState('in');
  const w = window.innerWidth;
  const h = window.innerHeight;
  const R = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 40;
  const dark = tone === 'dark';

  return (
    <motion.div
      className="fixed inset-0 z-[95] flex items-center justify-center px-6"
      style={{ background }}
      initial={{ clipPath: `circle(0px at ${x}px ${y}px)`, opacity: 1 }}
      animate={phase === 'in' ? { clipPath: `circle(${R}px at ${x}px ${y}px)` } : { opacity: 0 }}
      transition={
        phase === 'in'
          ? { duration: 0.85, ease: [0.65, 0, 0.35, 1] }
          : { duration: 0.75, delay: label ? 0.55 : 0.1, ease: 'easeOut' }
      }
      onAnimationComplete={() => {
        if (phase === 'in') {
          onCovered();
          setPhase('out');
        } else {
          onDone();
        }
      }}
      aria-hidden
    >
      {label && (
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p
            className={`text-[0.68rem] font-semibold uppercase tracking-[0.4em] sm:text-xs ${
              dark ? 'text-[#8a5a8f]' : 'text-amber-100/80'
            }`}
          >
            ✦ {label.chapter} ✦
          </p>
          <p
            className={`mt-3 font-display text-4xl font-semibold italic sm:text-6xl ${
              dark ? 'text-[#3d1f4e]' : 'text-cream text-glow'
            }`}
          >
            {label.title}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
