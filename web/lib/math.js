// Frame-rate independent damping & springs.
export const damp = (current, target, lambda, dt) =>
  current + (target - current) * (1 - Math.exp(-lambda * dt));

export const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// Simple critically-ish damped spring (semi-implicit Euler, fixed substeps).
export function createSpring(value = 0, { stiffness = 170, damping = 22, mass = 1 } = {}) {
  const s = { value, velocity: 0, target: value, stiffness, damping, mass };
  s.step = (dt) => {
    const sub = Math.max(1, Math.ceil(dt / (1 / 120)));
    const h = Math.min(dt, 0.05) / sub;
    for (let i = 0; i < sub; i++) {
      const force = (s.target - s.value) * s.stiffness;
      const damp = s.velocity * s.damping;
      const accel = (force - damp) / s.mass;
      s.velocity += accel * h;
      s.value += s.velocity * h;
    }
    return s.value;
  };
  return s;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const hashSeed = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return Math.floor((x - Math.floor(x)) * 1e9) >>> 0;
};
