import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import config from './config/birthday.config';
import { WORLD_ORDER, WORLD_STYLE, worldTitle } from './worlds';
import { useMusic } from './components/music/MusicProvider';
import MusicToggle from './components/music/MusicToggle';
import Petals from './components/effects/Petals';
import Iris from './components/nav/Iris';
import { BackButton, WorldFooter } from './components/nav/WorldNav';
import IntroScene from './scenes/IntroScene';
import HubScene from './scenes/HubScene';
import GalleryScene from './scenes/GalleryScene';
import TimelineScene from './scenes/TimelineScene';
import DreamsScene from './scenes/DreamsScene';
import CelebrationScene from './scenes/CelebrationScene';
import GiftScene from './scenes/GiftScene';
import JapanScene from './scenes/JapanScene';

const SCENES = {
  memories: GalleryScene,
  story: TimelineScene,
  dreams: DreamsScene,
  celebrate: CelebrationScene,
};

const scrollTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

export default function App() {
  const [view, setView] = useState('intro'); // intro | hub | memories | story | dreams | celebrate | gift
  const [introKey, setIntroKey] = useState(0);
  // Doors opened during this visit (starts fresh every time the site is opened)
  const [visited, setVisited] = useState([]);
  const [iris, setIris] = useState(null);
  const [letterOpened, setLetterOpened] = useState(false);
  const music = useMusic();

  const viewRef = useRef(view);
  viewRef.current = view;
  const irisRef = useRef(iris);
  irisRef.current = iris;
  const backOrigin = useRef(null);

  const required = Math.min(WORLD_ORDER.length, Math.max(1, config.hub.unlockAfter ?? WORLD_ORDER.length));
  const doorsOpened = WORLD_ORDER.filter((id) => visited.includes(id)).length;
  const giftUnlocked = !config.hub.lockLastGift || doorsOpened >= required;

  useEffect(() => {
    document.title = config.pageTitle;
    if (window.location.hash) window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = view === 'intro' ? 'hidden' : '';
  }, [view]);

  useEffect(() => {
    // clean up the old "remembered doors" from earlier versions of the site
    try {
      localStorage.removeItem('birthday-visited-doors');
    } catch {
      /* storage unavailable — fine */
    }
  }, []);

  /** Start an iris transition to `target`. history: 'push' | 'replace' | undefined */
  const go = useCallback((target, origin, history) => {
    // Ignore taps while a transition is still covering the screen; once it's fading out, a new one may start
    if (irisRef.current && !irisRef.current.covered) return;
    const o = origin ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    setIris({ ...o, target, history, key: Date.now() });
  }, []);

  const onCovered = () => {
    irisRef.current.covered = true;
    const { target, history } = irisRef.current;
    const url = target === 'hub' ? window.location.pathname + window.location.search : `#${target}`;
    if (history === 'push') window.history.pushState({ view: target }, '', url);
    else if (history === 'replace') window.history.replaceState(target === 'hub' ? null : { view: target }, '', url);
    const from = viewRef.current;
    setView(target);
    if (WORLD_ORDER.includes(target)) setVisited((v) => (v.includes(target) ? v : [...v, target]));
    scrollTop();
    // Coming back from Japan: land on the ticket again, not the top of the letter
    if (target === 'gift' && from === 'japan') scrollToTicket.current = true;
  };

  const scrollToTicket = useRef(false);
  useEffect(() => {
    if (view === 'gift' && scrollToTicket.current) {
      scrollToTicket.current = false;
      document
        .querySelector('button[aria-label="Open your boarding pass"]')
        ?.scrollIntoView({ behavior: 'instant', block: 'center' });
    }
  }, [view]);

  // Phone / browser back button returns to the map
  useEffect(() => {
    const onPop = (e) => {
      if (viewRef.current === 'intro') return;
      const target = e.state?.view || 'hub';
      if (target === viewRef.current) return;
      go(target, backOrigin.current);
      backOrigin.current = null;
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [go]);

  const openFromHub = (id, origin) => go(id, origin, 'push');
  const nextWorld = (id, origin) => go(id, origin, 'replace');
  const backToHub = (origin) => {
    if (window.history.state?.view) {
      backOrigin.current = origin;
      window.history.back();
    } else {
      go('hub', origin, 'replace');
    }
  };

  const enter = () => {
    music.start();
    scrollTop();
    setView('hub');
  };

  const replay = () => {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    setVisited([]);
    setLetterOpened(false);
    setIntroKey((k) => k + 1);
    setView('intro');
    scrollTop();
  };

  /** The next door to suggest after finishing a world. The last gift is only offered from the Celebration. */
  const nextFor = (id) => {
    const idx = WORLD_ORDER.indexOf(id);
    for (let k = 1; k <= WORLD_ORDER.length; k += 1) {
      const c = WORLD_ORDER[(idx + k) % WORLD_ORDER.length];
      if (!visited.includes(c)) return c;
    }
    return id === 'celebrate' && giftUnlocked ? 'gift' : null;
  };

  const Scene = SCENES[view];
  const irisStyle = iris ? WORLD_STYLE[iris.target] ?? WORLD_STYLE.hub : null;

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{view === 'intro' && <IntroScene key={introKey} onEnter={enter} />}</AnimatePresence>

      {view !== 'intro' && (
        <main className="relative overflow-x-clip">
          <Petals count={12} seed={19} className="fixed inset-0 z-40" />

          {view === 'hub' && (
            <HubScene visited={visited} giftUnlocked={giftUnlocked} required={required} onOpen={openFromHub} />
          )}

          {Scene && (
            <div key={view}>
              <BackButton onBack={backToHub} />
              <Scene />
              <WorldFooter
                next={nextFor(view)}
                onNext={nextWorld}
                onBack={backToHub}
                bg={WORLD_STYLE[view].footerBg}
                tone={WORLD_STYLE[view].tone}
              />
            </div>
          )}

          {view === 'gift' && (
            <div key="gift">
              <BackButton onBack={backToHub} />
              <GiftScene
                opened={letterOpened}
                onOpened={() => setLetterOpened(true)}
                onReplay={replay}
                onBack={backToHub}
                onTicket={(origin) => go('japan', origin, 'push')}
              />
            </div>
          )}

          {view === 'japan' && (
            <div key="japan">
              <BackButton onBack={backToHub} label="Back" />
              <JapanScene onBack={backToHub} onReplay={replay} />
            </div>
          )}
        </main>
      )}

      {iris && (
        <Iris
          key={iris.key}
          x={iris.x}
          y={iris.y}
          background={irisStyle.iris}
          tone={irisStyle.tone}
          label={worldTitle(iris.target)}
          onCovered={onCovered}
          onDone={() => setIris(null)}
        />
      )}

      <MusicToggle />
    </MotionConfig>
  );
}
