// Logo sampling: convert the PNG logo into a deterministic point cloud
// (reads the alpha channel) so it can morph in Three.js / canvas.
import { mulberry32 } from './math';

const cache = new Map();
let imagePromise = null;

function loadImage(src) {
  if (imagePromise) return imagePromise;
  imagePromise = new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
  return imagePromise;
}

/**
 * Returns points normalized so height spans -1..1 and width keeps aspect.
 */
export async function sampleLogoPoints(count = 360, seed = 7) {
  const key = `${count}:${seed}`;
  if (cache.has(key)) return cache.get(key);
  const rng = mulberry32(seed);
  let points = [];
  try {
    const img = await loadImage('/images/logo-pp.png');
    const W = 220;
    const H = Math.max(1, Math.round((W * img.height) / img.width));
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, W, H);
    const data = ctx.getImageData(0, 0, W, H).data;
    const px = [];
    for (let y = 0; y < H; y += 1) {
      for (let x = 0; x < W; x += 1) {
        if (data[(y * W + x) * 4 + 3] > 140) px.push([x, y]);
      }
    }
    for (let i = 0; i < count; i++) {
      const p = px[Math.floor(rng() * px.length)] || [W / 2, H / 2];
      points.push({
        x: (p[0] / H - W / H / 2) * 2,
        y: -(p[1] / H - 0.5) * 2,
      });
    }
  } catch {
    // Fallback: a deterministic rounded-rectangle cloud so scenes never break.
    for (let i = 0; i < count; i++) {
      const a = rng() * Math.PI * 2;
      points.push({ x: Math.cos(a) * 1.1 + (rng() - 0.5) * 0.4, y: Math.sin(a) * 0.6 + (rng() - 0.5) * 0.3 });
    }
  }
  cache.set(key, points);
  return points;
}

export const LOGO_ASPECT = 1.6; // updated at runtime by consumers; sampling preserves real aspect
