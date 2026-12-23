/**
 * Shared physics for the kinetic add-on layer (motion pass 2026).
 *
 * Nothing here runs on its own: MotionSystem.jsx drives these springs from the
 * single GSAP ticker that already powers ScrollTrigger, so the site keeps one
 * frame loop. Everything is frame-rate independent via 1 - exp(-k * dt).
 *
 * Only transform / opacity / clip-path / filter are ever animated, and the
 * per-frame loop never reads layout (rects are cached in pointer handlers).
 */

export const SPRING_PRESETS = {
  gentle: { stiffness: 120, damping: 20, mass: 1 },
  snappy: { stiffness: 170, damping: 22, mass: 1 },
  heavy: { stiffness: 90, damping: 18, mass: 1.4 },
};

/** Frame-rate independent exponential damping. */
export function frameDamp(current, target, lambda, dt) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/** Critically damped-ish spring, integrated semi-implicitly. */
export function createSpring(preset = "snappy", initial = 0) {
  const { stiffness, damping, mass } = SPRING_PRESETS[preset] || SPRING_PRESETS.snappy;
  let value = initial;
  let velocity = 0;
  return {
    get value() {
      return value;
    },
    get velocity() {
      return velocity;
    },
    step(target, dt) {
      const h = Math.min(dt, 1 / 30);
      const force = -stiffness * (value - target);
      const damper = -damping * velocity;
      velocity += ((force + damper) / mass) * h;
      value += velocity * h;
      return value;
    },
    reset(v = 0) {
      value = v;
      velocity = 0;
    },
  };
}

/** Global, smoothed motion inputs shared by every effect. */
export const motion = {
  scrollVelocity: 0, // px/s, smoothed and clamped
  scrollSpeed: 0, // 0..1 normalised
  scrollDirection: 0, // -1 up, 1 down, 0 idle
  pointerX: 0,
  pointerY: 0,
  pointerVX: 0,
  pointerVY: 0,
  pointerSpeed: 0,
  reduced: false,
  coarse: false,
  quality: 1, // 1 = full, 0.5 = reduced-effects mode
};

let lastScrollY = 0;
let lastPointerX = 0;
let lastPointerY = 0;

export function resetScrollOrigin(y) {
  lastScrollY = y;
}

export function trackScroll(y, dt) {
  if (dt <= 0) return;
  const raw = (y - lastScrollY) / dt;
  lastScrollY = y;
  motion.scrollVelocity = clamp(frameDamp(motion.scrollVelocity, raw, 14, dt), -3200, 3200);
  motion.scrollSpeed = Math.min(1, Math.abs(motion.scrollVelocity) / 1800);
  motion.scrollDirection = Math.abs(motion.scrollVelocity) < 8 ? 0 : Math.sign(motion.scrollVelocity);
}

export function trackPointer(x, y, dt) {
  if (dt <= 0) return;
  const vx = (x - lastPointerX) / dt;
  const vy = (y - lastPointerY) / dt;
  lastPointerX = x;
  lastPointerY = y;
  motion.pointerX = x;
  motion.pointerY = y;
  motion.pointerVX = clamp(frameDamp(motion.pointerVX, vx, 18, dt), -4000, 4000);
  motion.pointerVY = clamp(frameDamp(motion.pointerVY, vy, 18, dt), -4000, 4000);
  motion.pointerSpeed = Math.min(1, Math.hypot(motion.pointerVX, motion.pointerVY) / 2600);
}

export function decayPointer(dt) {
  motion.pointerVX = frameDamp(motion.pointerVX, 0, 6, dt);
  motion.pointerVY = frameDamp(motion.pointerVY, 0, 6, dt);
  motion.pointerSpeed = Math.min(1, Math.hypot(motion.pointerVX, motion.pointerVY) / 2600);
}

/**
 * Watches frame cost; after sustained frames over budget it flips the shared
 * quality flag so effects can halve their amplitudes (never their content).
 */
export function createPerfMonitor(onDegrade, { budgetMs = 20, strikes = 45 } = {}) {
  let over = 0;
  let degraded = false;
  return (dt) => {
    const ms = dt * 1000;
    if (ms > budgetMs) over += 1;
    else over = Math.max(0, over - 2);
    if (!degraded && over >= strikes) {
      degraded = true;
      motion.quality = 0.5;
      onDegrade?.();
    }
    return ms;
  };
}
