// Central motion design system — one timing/easing language everywhere.
export const EASE = [0.22, 1, 0.36, 1];        // signature ease-out-expo-ish
export const EASE_IN_OUT = [0.76, 0, 0.24, 1]; // cinematic panels

export const DURATION = {
  micro: 0.18,
  fast: 0.35,
  base: 0.55,
  slow: 0.9,
  cinematic: 1.3,
};

export const STAGGER = {
  tight: 0.045,
  base: 0.07,
  loose: 0.12,
};

// No spring/bounce presets — the system deliberately uses tween easings only.

export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -14 },
  transition: { duration: DURATION.base, delay, ease: EASE },
});
