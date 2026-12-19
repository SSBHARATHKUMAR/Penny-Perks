// Shared Web Audio: ambient drone + thunder, gated by the Sound toggle.
let ctx = null;
let master = null;
let droneNodes = null;
let enabled = false;
const listeners = new Set();

function ensure() {
  if (typeof window === 'undefined') return null;
  if (ctx) return ctx;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  ctx = new Ctx();
  master = ctx.createGain();
  master.gain.value = 0.0001;
  master.connect(ctx.destination);
  buildDrone();
  return ctx;
}

function buildDrone() {
  if (!ctx || droneNodes) return;
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  osc1.type = 'sine';
  osc2.type = 'sine';
  osc1.frequency.value = 55;
  osc2.frequency.value = 82.41;
  osc2.detune.value = -7;
  const g1 = ctx.createGain();
  g1.gain.value = 0.18;
  const g2 = ctx.createGain();
  g2.gain.value = 0.12;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  filter.Q.value = 0.5;
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.type = 'sine';
  lfo.frequency.value = 0.06;
  lfoGain.gain.value = 80;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  osc1.connect(g1);
  g1.connect(filter);
  osc2.connect(g2);
  g2.connect(filter);
  filter.connect(master);
  osc1.start();
  osc2.start();
  lfo.start();
  droneNodes = [osc1, osc2, lfo];
}

export async function setSoundEnabled(v) {
  enabled = v;
  const c = ensure();
  if (!c) return;
  if (v && c.state === 'suspended') {
    try { await c.resume(); } catch { /* ignore */ }
  }
  master.gain.setTargetAtTime(v ? 0.12 : 0.0001, c.currentTime, 0.25);
  listeners.forEach((l) => l(v));
}

export function isSoundEnabled() {
  return enabled;
}

export function subscribeSound(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function playThunder(distance = 1) {
  if (!enabled || !ctx) return;
  const dur = 1.6;
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * Math.exp(-i / (ctx.sampleRate * 0.5));
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = Math.max(120, 520 / Math.max(0.4, distance));
  const g = ctx.createGain();
  src.connect(lp);
  lp.connect(g);
  g.connect(master);
  const t = ctx.currentTime + 0.1 * distance;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.3 / Math.max(1, distance), t + 0.06);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 1.45);
  src.start(t);
  src.stop(t + 1.5);
}
