import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const SHOT_DIR = path.join(process.cwd(), 'screenshots', 'mobile');
fs.mkdirSync(SHOT_DIR, { recursive: true });

const WIDTHS = [320, 360, 390, 430, 768, 1280];

const PAGES = [
  { name: 'home', path: '/' },
  { name: 'products', path: '/products' },
  { name: 'pos', path: '/products/pos' },
  { name: 'lms', path: '/products/lms' },
  { name: 'solutions', path: '/solutions' },
  { name: 'restaurants', path: '/solutions/restaurants' },
  { name: 'education', path: '/solutions/education' },
  { name: 'services', path: '/services' },
  { name: 'customers', path: '/customers' },
  { name: 'about', path: '/about' },
  { name: 'team', path: '/team' },
  { name: 'careers', path: '/careers' },
  { name: 'contact', path: '/contact' },
  { name: 'privacy', path: '/privacy' },
  { name: 'terms', path: '/terms' },
  { name: 'refunds', path: '/refunds' },
  { name: 'technology', path: '/technology' },
  { name: 'news', path: '/news' },
  { name: 'blog', path: '/blog' },
  { name: 'trust', path: '/trust' },
];

const audit = () => {
  const result = { overflow: 0, overlaps: [], smallText: [], smallTargets: [] };
  const doc = document.documentElement;
  result.overflow = Math.max(0, doc.scrollWidth - doc.clientWidth);

  const isVisible = (el) => {
    let probe = el;
    let opacity = 1;
    while (probe && probe !== document.documentElement) {
      const cs = getComputedStyle(probe);
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      opacity *= parseFloat(cs.opacity || '1');
      probe = probe.parentElement;
    }
    // closed <details> content is not rendered
    const details = el.closest('details');
    if (details && !details.open && !el.closest('summary')) return false;
    return opacity >= 0.08;
  };

  // text elements
  const seen = new Set();
  const texts = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.textContent || !node.textContent.trim()) continue;
    const el = node.parentElement;
    if (!el || seen.has(el)) continue;
    seen.add(el);
    if (!isVisible(el)) continue;
    if (el.closest('[aria-hidden="true"]')) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    const entry = { el, text: node.textContent.trim().slice(0, 45), fs, r: { left: r.left, right: r.right, top: r.top, bottom: r.bottom } };
    texts.push(entry);
    if (fs < 13.5) result.smallText.push({ text: entry.text, fs });
  }

  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i];
      const b = texts[j];
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
      if (a.text === b.text && Math.abs(a.r.top - b.r.top) < 1) continue;
      const x = Math.max(0, Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left));
      const y = Math.max(0, Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top));
      if (x * y > 12) result.overlaps.push({ a: a.text, b: b.text, area: Math.round(x * y) });
    }
  }

  // tap targets
  const targets = document.querySelectorAll('a, button, input, select, textarea, [role="button"]');
  const seenT = new Set();
  targets.forEach((el) => {
    if (seenT.has(el) || !isVisible(el)) return;
    seenT.add(el);
    const cs = getComputedStyle(el);
    // WCAG 2.5.8 exempts inline links inside a sentence
    if (cs.display === 'inline') return;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    if (r.height < 43.5 || r.width < 43.5) {
      result.smallTargets.push({
        tag: el.tagName.toLowerCase(),
        label: (el.getAttribute('aria-label') || el.textContent || el.getAttribute('placeholder') || '').trim().slice(0, 40),
        w: Math.round(r.width),
        h: Math.round(r.height),
      });
    }
  });

  // de-duplicate lists
  const uniq = (arr, key) => {
    const map = new Map();
    arr.forEach((o) => { if (!map.has(o[key])) map.set(o[key], o); });
    return [...map.values()];
  };
  result.smallText = uniq(result.smallText, 'text');
  result.smallTargets = uniq(result.smallTargets, 'label');
  return result;
};

for (const width of WIDTHS) {
  for (const p of PAGES) {
    test(`${p.name} @ ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: width < 768 ? 800 : 900 });
      await page.addInitScript(() => {
        try { sessionStorage.setItem('pp_pre', '1'); } catch { /* ignore */ }
        window.__ppNoLenis = true;
      });
      await page.goto(p.path);
      await page.waitForFunction(() => document.fonts.status === 'loaded');
      await page.waitForFunction(() => Array.from(document.images).every((i) => i.complete), null, { timeout: 10000 }).catch(() => {});
      // reveal everything for layout auditing
      await page.addStyleTag({
        content: `
          .reveal, [data-word] { opacity: 1 !important; transform: none !important; transition: none !important; }
        `,
      });
      await page.waitForTimeout(400);

      const res = await page.evaluate(audit);
      await page.screenshot({ path: path.join(SHOT_DIR, `${p.name}-${width}.png`), fullPage: false });

      if (res.overflow > 1) console.log(`\nOVERFLOW ${p.name} @${width}: ${res.overflow}px`);
      if (res.overlaps.length) {
        console.log(`\nOVERLAP ${p.name} @${width}:`);
        res.overlaps.slice(0, 12).forEach((o) => console.log(`  "${o.a}" ∩ "${o.b}" (${o.area}px²)`));
      }
      if (res.smallText.length) {
        console.log(`\nSMALL TEXT ${p.name} @${width}:`);
        res.smallText.slice(0, 20).forEach((t) => console.log(`  ${t.fs}px "${t.text}"`));
      }
      if (res.smallTargets.length) {
        console.log(`\nSMALL TARGET ${p.name} @${width}:`);
        res.smallTargets.slice(0, 20).forEach((t) => console.log(`  ${t.tag} ${t.w}x${t.h} "${t.label}"`));
      }

      expect(res.overflow, 'horizontal overflow').toBeLessThanOrEqual(1);
      expect(res.overlaps, 'text overlaps').toEqual([]);
      expect(res.smallText, 'text under 14px').toEqual([]);
      expect(res.smallTargets, 'tap targets under 44px').toEqual([]);
    });
  }
}
