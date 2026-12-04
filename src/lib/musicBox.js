/**
 * A tiny, original music-box lullaby generated with the Web Audio API.
 * Used only when no music file is provided in public/music/.
 */
const midiToFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);

// Fmaj7 – C(add9)/E – Dm7 – B♭maj7 : soft and nostalgic
const CHORDS = [
  [53, 57, 60, 64],
  [52, 55, 60, 62],
  [50, 53, 57, 60],
  [46, 50, 53, 57],
];

// Melody per bar: { eighthIndex: midiNote }
const MELODY = [
  { 0: 81, 4: 79, 6: 77 },
  { 0: 79, 4: 76 },
  { 0: 77, 2: 76, 4: 74 },
  { 0: 74, 4: 72, 6: 74 },
  { 0: 84, 4: 81 },
  { 0: 79, 4: 81, 6: 79 },
  { 0: 77, 4: 81 },
  { 0: 79, 4: 77 },
];

export function createMusicBox() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;

  const ctx = new Ctx();
  const master = ctx.createGain();
  master.gain.value = 0;

  const tone = ctx.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = 3400;
  master.connect(tone);
  tone.connect(ctx.destination);

  // Dreamy echo
  const send = ctx.createGain();
  const delay = ctx.createDelay(1.5);
  delay.delayTime.value = 0.39;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.33;
  const wet = ctx.createGain();
  wet.gain.value = 0.3;
  send.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(wet);
  wet.connect(tone);

  const tempo = 74;
  const eighth = 60 / tempo / 2;

  function pluck(freq, time, vel, dur) {
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const g = ctx.createGain();
    const g2 = ctx.createGain();
    o1.type = 'sine';
    o2.type = 'triangle';
    o1.frequency.value = freq;
    o2.frequency.value = freq * 2;
    g2.gain.value = 0.22;
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(vel, time + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    o1.connect(g);
    o2.connect(g2);
    g2.connect(g);
    g.connect(master);
    g.connect(send);
    o1.start(time);
    o2.start(time);
    o1.stop(time + dur + 0.05);
    o2.stop(time + dur + 0.05);
  }

  function pad(freq, time, dur) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(0.06, time + dur * 0.35);
    g.gain.linearRampToValueAtTime(0.0001, time + dur);
    o.connect(g);
    g.connect(master);
    o.start(time);
    o.stop(time + dur + 0.05);
  }

  let step = 0;
  let nextTime = 0;
  let timer = null;
  let stopTimer = null;

  function schedule() {
    while (nextTime < ctx.currentTime + 0.3) {
      const bar = Math.floor(step / 8) % MELODY.length;
      const i = step % 8;
      const chord = CHORDS[bar % CHORDS.length];
      const up = chord.map((n) => n + 12);
      const arp = [up[0], up[1], up[2], up[3], up[0] + 12, up[3], up[2], up[1]];
      pluck(midiToFreq(arp[i]), nextTime, 0.06, 1.7);
      const mel = MELODY[bar][i];
      if (mel) pluck(midiToFreq(mel), nextTime + 0.005, 0.12, 2.6);
      if (i === 0) pad(midiToFreq(chord[0] - 12), nextTime, eighth * 8);
      nextTime += eighth;
      step += 1;
    }
  }

  return {
    /** Must be called inside a user gesture on iOS to unlock audio. */
    unlock() {
      if (ctx.state === 'suspended') ctx.resume();
    },
    start(volume = 0.5) {
      clearTimeout(stopTimer);
      ctx.resume();
      if (!timer) {
        nextTime = ctx.currentTime + 0.1;
        timer = setInterval(schedule, 80);
        schedule();
      }
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(Math.max(0.05, volume) * 0.9, now + 2.5);
    },
    stop() {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0, now + 0.5);
      clearTimeout(stopTimer);
      stopTimer = setTimeout(() => {
        clearInterval(timer);
        timer = null;
        ctx.suspend();
      }, 550);
    },
    close() {
      clearInterval(timer);
      clearTimeout(stopTimer);
      ctx.close();
    },
  };
}
