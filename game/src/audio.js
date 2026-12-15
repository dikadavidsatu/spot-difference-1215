// audio.js — every sound is synthesised in the browser: no files, no network.
// A find climbs a pentatonic ladder with your combo, a mistake buzzes low,
// a hint shimmers, and clearing a picture rings a small harbour-bell fanfare.

let ctx = null;
let master = null;
let muted = false;
let padNodes = null;

function ensureContext() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.9;
  master.connect(ctx.destination);
  return ctx;
}

export function setMuted(value) {
  muted = value;
  if (master) master.gain.setTargetAtTime(muted ? 0 : 0.9, ctx.currentTime, 0.03);
  return muted;
}

export function isMuted() {
  return muted;
}

function tone(freq, { type = 'sine', dur = 0.25, gain = 0.16, delay = 0, slideTo = null } = {}) {
  const ac = ensureContext();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  env.gain.setValueAtTime(0, t0);
  env.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(env).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// Pentatonic ladder: each combo step rings one rung higher.
const LADDER = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

export function playFind(combo = 1) {
  const rung = LADDER[Math.min(combo - 1, LADDER.length - 1)];
  tone(rung, { type: 'triangle', dur: 0.34, gain: 0.2 });
  tone(rung * 2, { type: 'sine', dur: 0.22, gain: 0.07, delay: 0.02 });
  tone(rung * 1.5, { type: 'sine', dur: 0.3, gain: 0.1, delay: 0.07 });
}

export function playWrong() {
  tone(150, { type: 'square', dur: 0.22, gain: 0.07, slideTo: 92 });
  tone(75, { type: 'triangle', dur: 0.26, gain: 0.12, slideTo: 58 });
}

export function playHint() {
  tone(880, { type: 'sine', dur: 0.5, gain: 0.08, slideTo: 1568 });
  tone(1318.5, { type: 'sine', dur: 0.4, gain: 0.05, delay: 0.12 });
}

export function playClick() {
  tone(660, { type: 'triangle', dur: 0.07, gain: 0.06 });
}

export function playTick() {
  tone(1180, { type: 'sine', dur: 0.05, gain: 0.045 });
}

export function playWin() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    tone(f, { type: 'triangle', dur: 0.55, gain: 0.17, delay: i * 0.13 });
    tone(f * 2, { type: 'sine', dur: 0.4, gain: 0.05, delay: i * 0.13 });
  });
  tone(1318.51, { type: 'triangle', dur: 0.9, gain: 0.14, delay: 0.55 });
}

export function playLose() {
  [392, 329.63, 261.63].forEach((f, i) => {
    tone(f, { type: 'triangle', dur: 0.5, gain: 0.13, delay: i * 0.22 });
  });
}

// A barely-there harbour pad under the hunt: two slow detuned sines through
// a lowpass, started on the first user gesture and stopped with the mute.
export function startAmbience() {
  const ac = ensureContext();
  if (!ac || padNodes) return;
  const gain = ac.createGain();
  gain.gain.value = 0.0;
  gain.gain.setTargetAtTime(0.016, ac.currentTime, 1.6);
  const filter = ac.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  const oscA = ac.createOscillator();
  const oscB = ac.createOscillator();
  oscA.type = 'sine';
  oscB.type = 'sine';
  oscA.frequency.value = 130.81; // C3
  oscB.frequency.value = 196.0; // G3
  const lfo = ac.createOscillator();
  const lfoGain = ac.createGain();
  lfo.frequency.value = 0.07;
  lfoGain.gain.value = 0.006;
  lfo.connect(lfoGain).connect(gain.gain);
  oscA.connect(filter);
  oscB.connect(filter);
  filter.connect(gain).connect(master);
  oscA.start();
  oscB.start();
  lfo.start();
  padNodes = { gain, oscA, oscB, lfo };
}
