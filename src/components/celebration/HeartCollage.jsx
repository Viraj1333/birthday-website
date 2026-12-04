import { useCallback, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import config from '../../config/birthday.config';
import Photo from '../ui/Photo';
import { Lightbox } from '../../scenes/GalleryScene';

const EASE = [0.22, 1, 0.36, 1];

// Find a caption for a photo from the gallery/timeline, if there is one
function captionFor(src) {
  const g = config.gallery.photos?.find((p) => p.src === src);
  if (g) return g.caption;
  const t = config.timeline.milestones?.find((m) => m.photo === src);
  if (t) return t.title;
  if (src === config.finale.photo) return config.finale.photoCaption;
  return '';
}

/** n points spaced evenly along a heart outline, as % of a square box. Starts at the top dip. */
function heartSpots(n) {
  const pts = [];
  const STEPS = 600;
  for (let s = 0; s <= STEPS; s += 1) {
    const t = (s / STEPS) * Math.PI * 2;
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    pts.push([50 + (hx / 16) * 41, 11 + ((hy + 12) / 29) * 78]);
  }
  const cum = [0];
  for (let i = 1; i < pts.length; i += 1) {
    cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  }
  const total = cum[cum.length - 1];
  return Array.from({ length: n }, (_, i) => {
    const target = (i / n) * total;
    let j = 1;
    while (j < cum.length - 1 && cum[j] < target) j += 1;
    return { x: pts[j][0], y: pts[j][1], r: ((i * 37) % 15) - 7 };
  });
}

/** Photos arranged along the outline of a heart, with the age glowing in the middle. */
export default function HeartCollage() {
  const { celebration, age } = config;
  const srcs = celebration.collagePhotos ?? [];
  const photos = srcs.map((src) => ({ src, caption: captionFor(src) }));
  const n = photos.length;
  const [open, setOpen] = useState(null);
  const [dir, setDir] = useState(1);

  const nav = useCallback(
    (d) => {
      setDir(d);
      setOpen((i) => (i === null ? i : (i + d + n) % n));
    },
    [n],
  );
  const close = useCallback(() => setOpen(null), []);

  if (!n) return null;

  const spots = heartSpots(n);

  return (
    <div className="relative z-10 mx-auto mt-24 w-full max-w-3xl text-center sm:mt-28">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-[0.68rem] font-semibold uppercase tracking-[0.38em] text-amber-100/80 sm:text-xs"
      >
        ✦ {celebration.collageKicker} ✦
      </motion.p>
      <motion.h3
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
        className="mt-3 font-display text-4xl font-semibold italic text-cream text-glow sm:text-5xl"
      >
        {celebration.collageHeading}
      </motion.h3>

      <div className="relative mx-auto mt-6 aspect-square w-[min(94vw,600px)]">
        {/* soft heart glow */}
        <div
          className="glow-pulse pointer-events-none absolute inset-[18%] rounded-full"
          style={{ background: 'radial-gradient(closest-side, rgba(255,150,200,0.32), rgba(255,180,220,0.08) 60%, transparent)' }}
        />

        {/* centre */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center pb-[4%]"
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, delay: n * 0.07 + 0.3, ease: EASE }}
        >
          <motion.span
            className="text-shimmer font-display text-7xl font-bold leading-none sm:text-9xl"
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            {age}
          </motion.span>
          <span className="mt-1 font-script text-2xl text-pink-100 sm:text-4xl">{celebration.collageCenterText}</span>
        </motion.div>

        {/* photos on the heart */}
        {photos.map((p, i) => (
          <div
            key={p.src + i}
            className="absolute z-[2] w-[17%] -translate-x-1/2 -translate-y-1/2 hover:z-20 sm:w-[16%]"
            style={{ left: `${spots[i].x}%`, top: `${spots[i].y}%` }}
          >
            <motion.button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={p.caption ? `Open photo: ${p.caption}` : 'Open photo'}
              className="block w-full rounded-[6px] bg-[#fffaf3] p-[5%] shadow-[0_8px_20px_-6px_rgba(0,0,0,0.6),0_0_18px_rgba(255,180,220,0.35)]"
              initial={{ opacity: 0, scale: 0, rotate: spots[i].r * 3 }}
              whileInView={{ opacity: 1, scale: 1, rotate: spots[i].r }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 160, damping: 14, delay: i * 0.07 }}
              whileHover={{ scale: 1.25, rotate: 0, zIndex: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="relative aspect-square overflow-hidden rounded-[3px] bg-[#f3e6ee]">
                <Photo src={p.src} alt={p.caption} index={i} hint={false} />
              </div>
            </motion.button>
          </div>
        ))}
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open !== null && <Lightbox photos={photos} index={open} dir={dir} onClose={close} onNav={nav} />}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
