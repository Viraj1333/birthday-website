import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';
import { useMusic } from './MusicProvider';

export default function MusicToggle() {
  const { playing, toggle } = useMusic();

  return (
    <motion.button
      type="button"
      onClick={toggle}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      aria-label={playing ? 'Mute music' : 'Play music'}
      title={playing ? 'Mute music' : 'Play music'}
      className="fixed right-4 top-4 z-[70] flex h-12 items-center gap-2 rounded-full border border-white/25 bg-[#1c1236]/55 px-3.5 text-white shadow-[0_8px_30px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md transition hover:bg-[#2a1b4d]/70 sm:right-6 sm:top-6"
    >
      {playing ? <Volume2 size={20} strokeWidth={1.8} /> : <VolumeX size={20} strokeWidth={1.8} />}
      <span className="flex h-4 items-end gap-[3px]" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className="w-[3px] rounded-full bg-gradient-to-t from-pink-300 to-amber-100"
            animate={playing ? { height: ['30%', '100%', '45%', '80%', '30%'] } : { height: '25%' }}
            transition={
              playing
                ? { duration: 1.1 + i * 0.17, repeat: Infinity, ease: 'easeInOut', delay: i * 0.12 }
                : { duration: 0.3 }
            }
          />
        ))}
      </span>
    </motion.button>
  );
}
