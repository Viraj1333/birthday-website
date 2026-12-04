import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import config from '../config/birthday.config';
import ChapterHeading from '../components/ui/ChapterHeading';
import Photo from '../components/ui/Photo';
import SakuraBranch from '../components/ui/SakuraBranch';

const ASPECT = {
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
  tall: 'aspect-[3/4]',
};
const ROTATIONS = [-3, 2.5, -1.5, 3.2, -2.4, 1.6, -3.4, 2.1];

function Polaroid({ photo, index, onOpen }) {
  const rotate = ROTATIONS[index % ROTATIONS.length];
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(index)}
      className="polaroid group relative mb-7 block w-full break-inside-avoid text-left sm:mb-9"
      initial={{ opacity: 0, y: 50, rotate: rotate * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ rotate: 0, y: -8, scale: 1.035, transition: { duration: 0.4 } }}
      whileTap={{ scale: 0.98 }}
      aria-label={`Open photo: ${photo.caption}`}
    >
      <span className="tape" style={{ transform: `rotate(${index % 2 ? 4 : -4}deg)` }} />
      <div className={`relative overflow-hidden bg-[#f3e6ee] ${ASPECT[photo.shape] ?? ASPECT.portrait}`}>
        <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]">
          <Photo src={photo.src} alt={photo.caption} index={index} focus={photo.focus} />
        </div>
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(80,30,60,0.18) 100%)' }}
        />
        <span className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/70 text-[#7a4a7e] opacity-0 transition group-hover:opacity-100">
          <Expand size={15} />
        </span>
      </div>
      <p className="px-1 pb-4 pt-3 text-center font-hand text-[1.35rem] leading-tight text-[#5a3466] sm:text-2xl">
        {photo.caption}
      </p>
    </motion.button>
  );
}

export function Lightbox({ photos, index, dir, onClose, onNav }) {
  const photo = photos[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNav(1);
      if (e.key === 'ArrowLeft') onNav(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onNav]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center px-4 py-16"
      style={{ background: 'radial-gradient(ellipse at center, rgba(52,30,80,0.92), rgba(12,8,30,0.97))' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
    >
      <AnimatePresence mode="wait" custom={dir}>
        <motion.figure
          key={index}
          className="relative flex max-w-full cursor-grab flex-col items-center active:cursor-grabbing"
          initial={{ opacity: 0, x: dir * 70, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: dir * -70, scale: 0.96 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.5}
          onDragEnd={(_, info) => {
            if (info.offset.x < -70) onNav(1);
            else if (info.offset.x > 70) onNav(-1);
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="rounded-[4px] bg-[#fffaf3] p-2.5 pb-0 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7),0_0_60px_rgba(255,190,225,0.25)] sm:p-3.5 sm:pb-0">
            <Photo
              src={photo.src}
              alt={photo.caption}
              index={index}
              fit="contain"
              className="block max-h-[66svh] max-w-[84vw] select-none sm:max-w-[78vw]"
              placeholderClassName="block aspect-[4/5] w-[min(80vw,52svh)]"
            />
            <figcaption className="px-2 py-3 text-center font-hand text-2xl text-[#5a3466] sm:text-3xl">{photo.caption}</figcaption>
          </div>
        </motion.figure>
      </AnimatePresence>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNav(-1);
        }}
        className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-white/20 sm:left-6 sm:h-12 sm:w-12"
        aria-label="Previous photo"
      >
        <ChevronLeft />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNav(1);
        }}
        className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-white/20 sm:right-6 sm:h-12 sm:w-12"
        aria-label="Next photo"
      >
        <ChevronRight />
      </button>
      <button
        type="button"
        onClick={onClose}
        className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-white/20 sm:left-6 sm:top-6"
        aria-label="Close"
      >
        <X />
      </button>
      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs tracking-[0.3em] text-white/60">
        {index + 1} / {photos.length}
      </p>
    </motion.div>
  );
}

export default function GalleryScene() {
  const { gallery } = config;
  const photos = gallery.photos ?? [];
  const [open, setOpen] = useState(null);
  const [dir, setDir] = useState(1);

  const nav = useCallback(
    (d) => {
      setDir(d);
      setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length));
    },
    [photos.length],
  );
  const close = useCallback(() => setOpen(null), []);

  return (
    <section
      id="memories"
      className="relative overflow-hidden px-4 pb-28 pt-24 sm:px-8 sm:pt-32"
      style={{
        background:
          'linear-gradient(180deg, #f2c4d6 0%, #f9dbe7 14%, #fdeef2 45%, #fbe9f1 75%, #e3e6fb 100%)',
      }}
    >
      {/* soft light rays & bokeh */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(40% 30% at 15% 10%, rgba(255,255,255,0.7), transparent 70%), radial-gradient(30% 25% at 85% 35%, rgba(255,214,232,0.7), transparent 70%), radial-gradient(35% 25% at 20% 70%, rgba(222,210,255,0.6), transparent 70%), radial-gradient(30% 20% at 80% 90%, rgba(255,236,210,0.7), transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute -left-1/4 top-0 h-[60%] w-[150%] opacity-40"
        style={{ background: 'repeating-linear-gradient(115deg, rgba(255,255,255,0.0) 0 80px, rgba(255,255,255,0.55) 80px 120px, rgba(255,255,255,0) 120px 220px)', maskImage: 'linear-gradient(#000, transparent)', WebkitMaskImage: 'linear-gradient(#000, transparent)' }}
      />
      <SakuraBranch className="pointer-events-none absolute -left-6 top-0 w-48 opacity-90 sm:w-72 md:w-96" />
      <SakuraBranch className="pointer-events-none absolute -right-6 top-10 w-40 -scale-x-100 opacity-80 sm:w-64 md:w-80" />

      <ChapterHeading chapter={gallery.chapter} title={gallery.heading} subtitle={gallery.subtitle} tone="dark" className="mt-16 sm:mt-10" />

      <div className="relative z-10 mx-auto mt-16 max-w-6xl columns-2 gap-4 sm:gap-7 md:columns-3 lg:gap-9">
        {photos.map((p, i) => (
          <Polaroid key={`${p.src}-${i}`} photo={p} index={i} onOpen={(idx) => setOpen(idx)} />
        ))}
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open !== null && <Lightbox photos={photos} index={open} dir={dir} onClose={close} onNav={nav} />}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
