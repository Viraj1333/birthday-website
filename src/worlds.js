import config from './config/birthday.config';

/** The four doors on the front page, in order. The letter ('gift') comes last. */
export const WORLD_ORDER = ['memories', 'story', 'dreams', 'celebrate'];

/** How each world looks during the "iris" transition and in its footer. */
export const WORLD_STYLE = {
  hub: {
    iris: 'radial-gradient(circle at 50% 30%, #2a2163, #0b0a24 70%)',
    tone: 'light',
  },
  memories: {
    iris: 'linear-gradient(180deg, #f2c4d6, #fdeef2)',
    tone: 'dark',
    footerBg: '#e3e6fb',
  },
  story: {
    iris: 'linear-gradient(180deg, #e3e6fb, #a9bdee)',
    tone: 'dark',
    footerBg: '#8a7cc8',
  },
  dreams: {
    iris: 'linear-gradient(180deg, #8a7cc8, #f0a9b9 60%, #ffd9a6)',
    tone: 'light',
    footerBg: '#24163f',
  },
  celebrate: {
    iris: 'radial-gradient(circle at 50% 60%, #3a2358, #150e30 70%)',
    tone: 'light',
    footerBg: '#2a1a4a',
  },
  gift: {
    iris: 'radial-gradient(circle at 50% 50%, #3a2a68, #0b0a24 70%)',
    tone: 'light',
  },
  japan: {
    iris: 'radial-gradient(circle at 50% 70%, #ff8a8a 0%, #9a527f 35%, #1f1640 80%)',
    tone: 'light',
  },
};

export function worldTitle(id) {
  if (id === 'gift') return { chapter: config.letter.chapter, title: config.letter.heading };
  if (id === 'japan') return { chapter: config.japan.irisChapter, title: config.japan.irisTitle };
  if (id === 'hub') return null;
  const chapters = {
    memories: config.gallery.chapter,
    story: config.timeline.chapter,
    dreams: config.dreams.chapter,
    celebrate: config.celebration.chapter,
  };
  return { chapter: chapters[id], title: config.hub.doors[id]?.title };
}

/** Where a click happened (falls back to the element's centre for keyboard clicks). */
export function originFrom(e) {
  if (e && (e.clientX || e.clientY)) return { x: e.clientX, y: e.clientY };
  const r = e?.currentTarget?.getBoundingClientRect?.();
  if (r) return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  return null;
}
