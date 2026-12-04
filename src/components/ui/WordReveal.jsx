import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

/** Reveals text word-by-word with a soft blur-fade. */
export default function WordReveal({
  text,
  as = 'p',
  className = '',
  delay = 0,
  stagger = 0.06,
  duration = 0.9,
  inView = true,
  amount = 0.5,
}) {
  const Tag = motion[as] ?? motion.p;
  const words = String(text).split(' ');

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const child = {
    hidden: { opacity: 0, y: '0.35em', filter: 'blur(8px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration, ease: EASE } },
  };
  const trigger = inView ? { whileInView: 'show', viewport: { once: true, amount } } : { animate: 'show' };

  return (
    <Tag className={className} variants={container} initial="hidden" {...trigger} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden>
          <motion.span variants={child} className="inline-block">
            {w}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
