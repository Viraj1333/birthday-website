import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import config from '../../config/birthday.config';
import { createMusicBox } from '../../lib/musicBox';

const MusicContext = createContext({ playing: false, start: () => {}, toggle: () => {} });

function fade(audio, to, ms, done) {
  const from = audio.volume;
  const startT = performance.now();
  const tick = (now) => {
    const k = Math.min(1, (now - startT) / ms);
    audio.volume = Math.max(0, Math.min(1, from + (to - from) * k));
    if (k < 1) requestAnimationFrame(tick);
    else done?.();
  };
  requestAnimationFrame(tick);
}

export function MusicProvider({ children }) {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);
  const synthRef = useRef(null);
  const modeRef = useRef(null); // 'file' | 'synth' | null
  const busyRef = useRef(false);
  const volume = config.music?.volume ?? 0.5;

  const start = useCallback(async () => {
    if (busyRef.current) return;

    if (modeRef.current === 'file' && audioRef.current) {
      audioRef.current.play().catch(() => {});
      fade(audioRef.current, volume, 1500);
      setPlaying(true);
      return;
    }
    if (modeRef.current === 'synth' && synthRef.current) {
      synthRef.current.start(volume);
      setPlaying(true);
      return;
    }

    busyRef.current = true;
    // Unlock a Web Audio context inside the user's tap (needed on iOS)
    let synth = null;
    if (config.music?.fallbackMelody !== false) {
      synth = createMusicBox();
      synth?.unlock();
    }

    if (config.music?.src) {
      try {
        const audio = new Audio(config.music.src);
        audio.loop = true;
        audio.volume = 0;
        audio.preload = 'auto';
        await audio.play();
        audioRef.current = audio;
        modeRef.current = 'file';
        fade(audio, volume, 2500);
        synth?.close();
        setPlaying(true);
        busyRef.current = false;
        return;
      } catch {
        /* file missing or blocked — fall back to the music box */
      }
    }

    if (synth) {
      synthRef.current = synth;
      modeRef.current = 'synth';
      synth.start(volume);
      setPlaying(true);
    }
    busyRef.current = false;
  }, [volume]);

  const pause = useCallback(() => {
    if (modeRef.current === 'file' && audioRef.current) {
      const a = audioRef.current;
      fade(a, 0, 500, () => a.pause());
    } else if (modeRef.current === 'synth' && synthRef.current) {
      synthRef.current.stop();
    }
    setPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (playing) pause();
    else start();
  }, [playing, pause, start]);

  // Pause when the tab is hidden, resume when visible again
  const wasPlaying = useRef(false);
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) {
        wasPlaying.current = playing;
        if (playing) pause();
      } else if (wasPlaying.current) {
        wasPlaying.current = false;
        start();
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [playing, pause, start]);

  return <MusicContext.Provider value={{ playing, start, toggle }}>{children}</MusicContext.Provider>;
}

export const useMusic = () => useContext(MusicContext);
