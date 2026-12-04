import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import config from '../config/birthday.config';
import { WORLD_ORDER, originFrom } from '../worlds';
import StarField from '../components/effects/StarField';
import Moon from '../components/effects/Moon';
import Clouds from '../components/effects/Clouds';
import Fireflies from '../components/effects/Fireflies';
import WordReveal from '../components/ui/WordReveal';
import Cake from '../components/celebration/Cake';
import Photo from '../components/ui/Photo';
import Butterfly, { BUTTERFLY_COLORS, FlowerHead } from '../components/garden/Butterfly';

const EASE = [0.22, 1, 0.36, 1];
const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

/* ---------------- Little animated scenes inside each door ---------------- */

function MemoriesPreview() {
  const cards = [
    { l: '8%', t: '30%', r: -11, c: ['#c9b6f2', '#ffd6e8'], d: 0 },
    { l: '44%', t: '20%', r: 8, c: ['#bfe0ff', '#ffd9ec'], d: 1.2 },
    { l: '24%', t: '52%', r: -3, c: ['#ffe2c4', '#f7a8c4'], d: 0.6 },
  ];
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #ffd6e8 0%, #fdeef2 55%, #f1d3ea 100%)' }}>
      {cards.map((c, i) => {
        const photo = config.gallery.photos?.[i];
        return (
          <div key={i} className="absolute w-[48%]" style={{ left: c.l, top: c.t, transform: `rotate(${c.r}deg)` }}>
            <div className="float-slow bg-[#fffaf3] p-[6%] pb-[16%] shadow-[0_6px_14px_-6px_rgba(90,40,90,0.5)]" style={{ animationDelay: `${c.d}s` }}>
              <div className="relative aspect-square overflow-hidden" style={{ background: `linear-gradient(${c.c[0]}, ${c.c[1]})` }}>
                {photo && <Photo src={photo.src} alt="" index={i} hint={false} focus={photo.focus} />}
              </div>
            </div>
          </div>
        );
      })}
      {[
        ['14%', '14%'],
        ['72%', '62%'],
        ['60%', '10%'],
      ].map(([l, t], i) => (
        <span key={i} className="petal absolute" style={{ left: l, top: t, '--s': '9px', animationDuration: `${3 + i}s` }} />
      ))}
    </div>
  );
}

function StoryPreview() {
  const uid = useId().replace(/:/g, '');
  const stops = [
    [24, 140],
    [84, 102],
    [34, 64],
    [92, 24],
  ];
  const photos = (config.timeline.milestones ?? []).map((m) => m.photo).filter(Boolean);
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #e3e6fb 0%, #bcd3f5 55%, #9fb3ea 100%)' }}>
      <svg viewBox="0 0 120 160" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <path d="M6 48 C0 48 0 40 7 39 C7 32 16 30 20 35 C23 27 36 27 37 35 C44 32 50 38 47 44 C52 44 52 48 48 48 Z" fill="#fff" opacity="0.9" />
        <path d="M60 60 C54 60 54 52 61 51 C61 44 70 42 74 47 C77 39 90 39 91 47 C98 44 104 50 101 56 C106 56 106 60 102 60 Z" fill="#fff" opacity="0.7" />
        <path
          d="M24 140 C 44 124 96 128 84 102 C 72 78 26 90 34 64 C 40 44 80 46 92 24"
          stroke="#fff"
          strokeWidth="2"
          strokeDasharray="1 5"
          strokeLinecap="round"
          fill="none"
        />
        <defs>
          {stops.map(([x, y], i) => (
            <clipPath key={i} id={`${uid}c${i}`}>
              <circle cx={x} cy={y} r="12" />
            </clipPath>
          ))}
        </defs>
        {stops.map(([x, y], i) =>
          photos[i] ? (
            <g key={i}>
              <circle cx={x} cy={y} r="15" fill="#fff6d8" opacity="0.55" />
              <circle cx={x} cy={y} r="13.4" fill="#fff" />
              <image
                href={photos[i]}
                x={x - 12}
                y={y - 12}
                width="24"
                height="24"
                preserveAspectRatio="xMidYMin slice"
                clipPath={`url(#${uid}c${i})`}
              />
              <path
                transform={`translate(${x + 11} ${y - 11})`}
                d="M0 -4 L1.1 -1.1 L4 0 L1.1 1.1 L0 4 L-1.1 1.1 L-4 0 L-1.1 -1.1 Z"
                fill="#f5b971"
              />
            </g>
          ) : null,
        )}
      </svg>
    </div>
  );
}

function DreamsPreview() {
  const photo = config.hub.doors.dreams?.photo || config.finale.photo || config.gallery.photos?.[0]?.src;
  return (
    <div
      className="absolute inset-0"
      style={{ background: 'linear-gradient(180deg, #8a7cc8 0%, #c99bcd 35%, #f0a9b9 60%, #ffc39b 80%, #ffd9a6 100%)' }}
    >
      {/* photo in a flower wreath */}
      <div className="absolute left-1/2 top-[20%] w-[52%] -translate-x-1/2">
        <div className="float-slow relative aspect-square">
          <svg viewBox="0 0 100 100" className="absolute -inset-[16%] h-[132%] w-[132%] overflow-visible">
            {Array.from({ length: 14 }, (_, i) => {
              const a = (i / 14) * Math.PI * 2;
              const colors = ['#ffb3d1', '#fff1f6', '#ffd98a', '#c9b3ff'];
              return <FlowerHead key={i} x={50 + Math.cos(a) * 44} y={50 + Math.sin(a) * 44} r={i % 2 ? 7 : 9} petal={colors[i % 4]} rot={i * 20} />;
            })}
          </svg>
          <div className="absolute inset-0 overflow-hidden rounded-full border-2 border-white/90 bg-[#f3e6ee] shadow-[0_0_18px_rgba(255,200,230,0.8)]">
            {photo && <Photo src={photo} alt="" hint={false} focus="center 35%" />}
          </div>
        </div>
      </div>
      {/* butterflies */}
      {[
        ['8%', '12%', 0, 1],
        ['70%', '8%', 1.2, 2],
        ['76%', '56%', 0.6, 0],
      ].map(([l, t, d, c], i) => (
        <div key={i} className="float-slow absolute" style={{ left: l, top: t, animationDelay: `${d}s` }}>
          <Butterfly colors={BUTTERFLY_COLORS[c]} size={26} flap={0.28} />
        </div>
      ))}
      {/* little garden */}
      <svg viewBox="0 0 120 44" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[28%] w-full">
        <path d="M0 16 C 30 8 60 14 80 10 C 100 6 112 10 120 8 L120 44 L0 44Z" fill="#5d4386" />
        <path d="M0 28 C 40 22 80 30 120 24 L120 44 L0 44Z" fill="#3a2862" />
      </svg>
      <svg viewBox="0 0 120 40" className="absolute inset-x-0 bottom-0 h-[24%] w-full" preserveAspectRatio="xMidYMax slice">
        {[10, 26, 42, 58, 74, 90, 106].map((x, i) => (
          <g key={x}>
            <line x1={x} y1={40} x2={x} y2={22 + (i % 2) * 6} stroke="#5fa47a" strokeWidth="1.4" />
            <FlowerHead x={x} y={20 + (i % 2) * 6} r={6} petal={['#ffb3d1', '#ffd98a', '#c9b3ff', '#fff1f6'][i % 4]} rot={i * 15} />
          </g>
        ))}
      </svg>
    </div>
  );
}

function CelebratePreview() {
  const hang = (config.celebration.collagePhotos ?? []).slice(0, 3);
  const spots = [
    { l: '6%', t: '15%', r: -8, d: 0 },
    { l: '37%', t: '22%', r: 4, d: 0.6 },
    { l: '68%', t: '15%', r: 9, d: 1.2 },
  ];
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #150e30 0%, #24163f 60%, #3a2358 100%)' }}>
      {/* garland string */}
      <svg viewBox="0 0 120 40" preserveAspectRatio="none" className="absolute inset-x-0 top-[8%] h-[16%] w-full">
        <path d="M-4 4 Q 60 30 124 4" stroke="#e9d5ff" strokeWidth="0.8" fill="none" opacity="0.8" />
      </svg>
      {hang.map((src, i) => (
        <div key={src + i} className="absolute w-[28%]" style={{ left: spots[i].l, top: spots[i].t }}>
          <div className="float-slow" style={{ animationDelay: `${spots[i].d}s` }}>
            <div className="origin-top" style={{ transform: `rotate(${spots[i].r}deg)` }}>
              <div className="mx-auto mb-[-3px] h-2 w-1.5 rounded-sm bg-[#d9a46b]" />
              <div className="bg-[#fffaf3] p-[6%] pb-[18%] shadow-[0_6px_14px_-4px_rgba(0,0,0,0.6)]">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#f3e6ee]">
                  <Photo src={src} alt="" index={i} hint={false} />
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
      {[
        ['10%', '60%', 10, 0],
        ['84%', '58%', 12, 1],
        ['48%', '6%', 9, 2],
      ].map(([l, t, s, d], i) => (
        <span key={i} className="sparkle" style={{ left: l, top: t, fontSize: s, animationDelay: `${d}s` }}>
          ✦
        </span>
      ))}
      <div className="absolute bottom-[5%] left-1/2 w-[62%] -translate-x-1/2">
        <Cake age={config.age} />
      </div>
    </div>
  );
}

const PREVIEWS = {
  memories: MemoriesPreview,
  story: StoryPreview,
  dreams: DreamsPreview,
  celebrate: CelebratePreview,
};

/* ---------------- Door ---------------- */

function Door({ id, index, visited, onOpen }) {
  const door = config.hub.doors[id];
  const Preview = PREVIEWS[id];
  return (
    <motion.button
      type="button"
      onClick={(e) => onOpen(id, originFrom(e))}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 + index * 0.12, ease: EASE }}
      whileHover={{ y: -10 }}
      whileTap={{ scale: 0.97 }}
      className="group relative flex flex-col items-center text-center"
      aria-label={`Open ${door.title}`}
    >
      <div
        className="relative w-full rounded-b-[22px] rounded-t-full p-[3px] shadow-[0_0_28px_rgba(255,200,230,0.22)] transition-shadow duration-500 group-hover:shadow-[0_0_55px_rgba(255,214,170,0.6)]"
        style={{ background: 'linear-gradient(160deg, #fff1c9 0%, #f7b8d4 45%, #c9b3ff 100%)' }}
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-b-[19px] rounded-t-full">
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.07]">
            <Preview />
          </div>
          <div
            className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-30"
            style={{ background: 'radial-gradient(ellipse at 50% 40%, transparent 50%, rgba(20,8,40,0.45) 100%)' }}
          />
        </div>
        {visited && (
          <span
            className="absolute -top-3 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#fff5d6] to-[#ffc8de] text-sm text-[#b06a2a] shadow-[0_0_14px_rgba(255,214,150,0.9)]"
            title="Visited"
          >
            ✦
          </span>
        )}
      </div>
      <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-amber-100/70">
        {NUMERALS[index]}
      </p>
      <h3 className="mt-1 font-display text-xl font-semibold leading-tight text-cream text-glow sm:text-2xl">{door.title}</h3>
      <p className="mt-1 font-display text-sm italic text-pink-100/75 sm:text-base">{door.tagline}</p>
    </motion.button>
  );
}

/* ---------------- The sealed last gift ---------------- */

function LastGift({ unlocked, visitedCount, total, onOpen }) {
  const { lastGift } = config.hub;
  const [shakeKey, setShakeKey] = useState(0);

  const click = (e) => {
    if (unlocked) onOpen('gift', originFrom(e));
    else setShakeKey((k) => k + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, delay: 1.1, ease: EASE }}
      className="mt-16 flex flex-col items-center sm:mt-20"
    >
      <motion.button
        type="button"
        key={shakeKey}
        onClick={click}
        animate={shakeKey ? { x: [0, -12, 12, -8, 8, -4, 0] } : {}}
        transition={{ duration: 0.55 }}
        className="group relative flex flex-col items-center"
        aria-label={unlocked ? `${lastGift.title}: open` : `${lastGift.title}: locked`}
      >
        <div className="float-slow relative h-[100px] w-[156px] sm:h-[116px] sm:w-[180px]">
          <div
            className={`pointer-events-none absolute -inset-12 rounded-full transition-opacity duration-700 ${unlocked ? 'glow-pulse opacity-100' : 'opacity-40'}`}
            style={{ background: 'radial-gradient(closest-side, rgba(255,214,170,0.6), rgba(255,180,220,0.2) 60%, transparent)' }}
          />
          <div
            className={`absolute inset-0 overflow-hidden rounded-lg shadow-[0_18px_40px_-14px_rgba(0,0,0,0.7)] transition-[filter] duration-700 ${
              unlocked ? '' : 'saturate-[0.6] brightness-[0.85]'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#e9c3d8] to-[#d6a9c6]" />
            <div className="env-left absolute inset-0" />
            <div className="env-right absolute inset-0" />
            <div className="env-bottom absolute inset-0" />
            <div className="env-flap absolute inset-x-0 top-0 h-[56%]" />
          </div>
          <div
            className="absolute left-1/2 top-[56%] flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[#ffe1ec]"
            style={{
              background: 'radial-gradient(circle at 35% 30%, #f7a3bf, #d3537f 60%, #a83463)',
              boxShadow: '0 4px 12px rgba(120,20,60,0.45)',
            }}
          >
            {unlocked ? <span className="text-lg">♥</span> : <Lock size={17} />}
          </div>
          {unlocked &&
            [
              ['-8%', '-10%', 0],
              ['100%', '0%', 0.9],
              ['92%', '90%', 1.7],
              ['-4%', '86%', 2.4],
            ].map(([l, t, d], i) => (
              <span key={i} className="sparkle" style={{ left: l, top: t, fontSize: 14, animationDelay: `${d}s` }}>
                ✦
              </span>
            ))}
        </div>

        <p className="mt-6 text-[0.65rem] font-semibold uppercase tracking-[0.38em] text-amber-100/80">✦ {lastGift.title} ✦</p>
        <div className="mt-2 h-7">
          <AnimatePresence mode="wait">
            <motion.p
              key={shakeKey && !unlocked ? `shake${shakeKey}` : unlocked ? 'ready' : 'locked'}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4 }}
              className="font-display text-lg italic text-pink-100/85"
            >
              {unlocked ? lastGift.readyHint : shakeKey ? lastGift.shakeHint : lastGift.lockedHint}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.button>

      {!unlocked && (
        <div className="mt-3 flex items-center gap-2" aria-label={`${visitedCount} of ${total} doors opened`}>
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={`h-2 w-2 rounded-full transition-all duration-500 ${
                i < visitedCount ? 'bg-amber-200 shadow-[0_0_8px_rgba(255,220,150,0.9)]' : 'bg-white/25'
              }`}
            />
          ))}
          <span className="ml-2 text-xs tracking-wider text-white/60">
            {visitedCount} / {total}
          </span>
        </div>
      )}
    </motion.div>
  );
}

/* ---------------- Hub ---------------- */

export default function HubScene({ visited, giftUnlocked, required = WORLD_ORDER.length, onOpen }) {
  const { hub } = config;
  const visitedCount = WORLD_ORDER.filter((id) => visited.includes(id)).length;

  return (
    <section
      className="relative min-h-[100svh] overflow-hidden px-5 pb-20 pt-24 sm:pt-28"
      style={{
        background:
          'radial-gradient(90% 60% at 50% 0%, #2a2163 0%, rgba(42,33,99,0) 60%), linear-gradient(180deg, #0b0a24 0%, #1a1545 35%, #33255f 70%, #573a7a 100%)',
      }}
    >
      <StarField count={130} seed={101} />
      <Moon className="-left-4 -top-6 scale-75 opacity-75 sm:left-[2%] sm:top-[2%]" />
      <Clouds count={5} seed={61} top="#b9a8ea" bottom="#5a478f" opacity={0.25} minTop={10} maxTop={80} />
      <Fireflies count={20} seed={71} />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
        style={{ background: 'radial-gradient(70% 60% at 50% 100%, rgba(255,180,210,0.22), transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.15em' }}
            animate={{ opacity: 1, letterSpacing: '0.38em' }}
            transition={{ duration: 1.6, ease: EASE }}
            className="mb-4 text-[0.68rem] font-semibold uppercase text-amber-100/80 sm:text-xs"
          >
            ✦ {hub.kicker} ✦
          </motion.p>
          <WordReveal
            as="h1"
            text={hub.heading}
            inView={false}
            stagger={0.08}
            className="font-display text-[2.3rem] font-semibold leading-[1.1] text-cream text-glow sm:text-5xl md:text-6xl"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mx-auto mt-4 max-w-xl font-display text-lg italic text-pink-100/80 sm:text-xl"
          >
            {hub.subtitle}
          </motion.p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-x-5 gap-y-10 sm:mt-14 sm:gap-x-8 md:grid-cols-4">
          {WORLD_ORDER.map((id, i) => (
            <Door key={id} id={id} index={i} visited={visited.includes(id)} onOpen={onOpen} />
          ))}
        </div>

        <LastGift unlocked={giftUnlocked} visitedCount={Math.min(visitedCount, required)} total={required} onOpen={onOpen} />
      </div>
    </section>
  );
}
