// Seeded procedural lightning: midpoint displacement + random forks.
import { mulberry32 } from './math';

function midpoint(points, rng, displace, iterations, roughness = 0.55) {
  let pts = points;
  let d = displace;
  for (let it = 0; it < iterations; it++) {
    const next = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      next.push(a);
      const mx = (a[0] + b[0]) / 2;
      const my = (a[1] + b[1]) / 2;
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const off = (rng() * 2 - 1) * d;
      next.push([mx + nx * off, my + ny * off]);
    }
    next.push(pts[pts.length - 1]);
    pts = next;
    d *= roughness;
  }
  return pts;
}

/**
 * Build a bolt as an array of polylines in normalized 0..1 space.
 * Deterministic for a given seed.
 */
export function buildBolt({ seed = 1, x1 = 0.62, y1 = -0.05, x2 = 0.5, y2 = 0.62, forks = 3 } = {}) {
  const rng = mulberry32(seed);
  const main = midpoint([[x1, y1], [x2, y2]], rng, 0.14, 6);
  const lines = [main];
  const forkCount = Math.min(forks, 2 + Math.floor(rng() * 3));

  for (let f = 0; f < forkCount; f++) {
    const idx = 4 + Math.floor(rng() * (main.length * 0.55));
    const origin = main[Math.min(idx, main.length - 2)];
    const dirx = (rng() - 0.5) * 0.35;
    const len = 0.12 + rng() * 0.22;
    const end = [origin[0] + dirx, origin[1] + len];
    const branch = midpoint([origin, end], rng, 0.08, 4, 0.5);
    lines.push(branch);
    // occasional sub-fork
    if (rng() > 0.6) {
      const bi = Math.floor(branch.length * (0.3 + rng() * 0.4));
      const bo = branch[bi];
      const be = [bo[0] + (rng() - 0.5) * 0.18, bo[1] + 0.08 + rng() * 0.1];
      lines.push(midpoint([bo, be], rng, 0.05, 3, 0.5));
    }
  }
  return lines;
}

/**
 * Flicker envelope for a strike (ms). 2-3 restrikes inside ~100ms.
 */
export function strikeEnvelope(t) {
  // t in ms
  if (t < 0) return 0;
  if (t > 700) return 0;
  if (t < 42) return 1;
  if (t < 56) return 0.12;
  if (t < 82) return 0.9;
  if (t < 94) return 0.1;
  if (t < 118) return 0.7;
  const fade = 1 - (t - 118) / 500;
  return Math.max(0, fade) * 0.55;
}
