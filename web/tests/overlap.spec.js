import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const SHOT_DIR = path.join(process.cwd(), 'screenshots');
fs.mkdirSync(SHOT_DIR, { recursive: true });

const VIEWPORTS = [
  { w: 360, h: 800 },
  { w: 390, h: 844 },
  { w: 768, h: 1024 },
  { w: 1024, h: 768 },
  { w: 1280, h: 900 },
  { w: 1440, h: 900 },
  { w: 1920, h: 1080 },
  { w: 844, h: 390, landscape: true },
];

const SCENES = [
  { id: 'hero', pinned: false },
  { id: 'counters', pinned: false },
  { id: 'trust', pinned: false },
  { id: 'capabilities', pinned: false },
  { id: 'products', pinned: false },
  { id: 'howitworks', pinned: false },
  { id: 'solutions', pinned: false },
  { id: 'platform', pinned: false },
  { id: 'posflow', pinned: false },
  { id: 'work', pinned: false },
  { id: 'next', pinned: false },
  { id: 'contact', pinned: false },
];

async function scrollToScene(page, scene, progress) {
  const requested = await page.evaluate(({ id, progress, pinned }) => {
    const el = document.querySelector(`[data-scene="${id}"]`);
    if (!el) return { error: 'no el' };
    const top = el.getBoundingClientRect().top + window.scrollY;
    let y;
    if (pinned) {
      const total = el.offsetHeight - window.innerHeight;
      y = top + Math.max(0, total) * progress;
    } else {
      y = top - 70;
    }
    if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
    return { y, top, hasLenis: !!window.__lenis };
  }, { id: scene.id, progress, pinned: scene.pinned });
  await page.waitForTimeout(1100);
  return requested;
}
const collectOverlaps = () => {
  const results = [];
  const seen = new Set();
  const els = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.textContent || !node.textContent.trim()) continue;
    const el = node.parentElement;
    if (!el || seen.has(el)) continue;
    seen.add(el);
    // effective visibility (ancestors count too)
    let probe = el;
    let opacity = 1;
    let hidden = false;
    while (probe && probe !== document.documentElement) {
      const cs = getComputedStyle(probe);
      if (cs.display === 'none' || cs.visibility === 'hidden') { hidden = true; break; }
      opacity *= parseFloat(cs.opacity || '1');
      probe = probe.parentElement;
    }
    if (hidden || opacity < 0.08) continue;
    if (el.closest('[aria-hidden="true"]')) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    if (r.bottom <= 0 || r.top >= window.innerHeight) continue;
    els.push({
      el,
      text: node.textContent.trim().slice(0, 40),
      r: { left: r.left, right: r.right, top: r.top, bottom: r.bottom },
    });
  }
  for (let i = 0; i < els.length; i++) {
    for (let j = i + 1; j < els.length; j++) {
      const a = els[i];
      const b = els[j];
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
      // The fixed nav intentionally overlays scrolling content (it gets a solid
      // blurred background). Anchor padding is handled with scroll-padding-top.
      if (a.el.closest('header') || b.el.closest('header')) continue;
      const x = Math.max(0, Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left));
      const y = Math.max(0, Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top));
      if (x * y > 12) {
        results.push({ a: a.text, b: b.text, area: Math.round(x * y) });
      }
    }
  }
  return results;
};

for (const vp of VIEWPORTS) {
  for (const scene of SCENES) {
    const progresses = scene.pinned ? [0.3, 0.62] : [0];
    for (const progress of progresses) {
      test(`${scene.id} @ ${vp.w}x${vp.h}${vp.landscape ? ' landscape' : ''} p=${progress}`, async ({ page }) => {
        await page.setViewportSize({ width: vp.w, height: vp.h });
        await page.addInitScript(() => {
          try { sessionStorage.setItem('pp_curtain', '1'); } catch { /* ignore */ }
          window.__ppNoLenis = true;
        });
        await page.goto('/');
        await page.waitForFunction(() => document.fonts.status === 'loaded');
        await page.waitForFunction(() => Array.from(document.images).every((i) => i.complete), null, { timeout: 10000 }).catch(() => {});
        await page.waitForFunction(() => !!window.__lenis, null, { timeout: 5000 }).catch(() => {});
        const req = await scrollToScene(page, scene, progress);
        const pos = await page.evaluate(() => ({ y: window.scrollY, lenis: window.__lenis?.scroll }));
        console.log(`    [${scene.id} ${vp.w}x${vp.h} p=${progress}] requested`, req, 'scroll', pos);        const overlaps = await page.evaluate(collectOverlaps);
        await page.screenshot({
          path: path.join(SHOT_DIR, `${scene.id}-${vp.w}x${vp.h}-${Math.round(progress * 100)}.png`),
          fullPage: false,
        });
        if (overlaps.length) {
          console.log(`\nOVERLAP ${scene.id} @${vp.w}x${vp.h} p=${progress}:`);
          overlaps.forEach((o) => console.log(`  "${o.a}" ∩ "${o.b}" (${o.area}px²)`));
        }
        expect(overlaps).toEqual([]);
      });
    }
  }
}
