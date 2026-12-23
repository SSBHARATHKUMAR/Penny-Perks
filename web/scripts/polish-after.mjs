import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE_URL || 'http://localhost:3000';
const OUT = path.join(process.cwd(), 'proof', 'polish', 'after');
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const skipCurtain = async (page) => {
  await page.addInitScript(() => {
    try { sessionStorage.setItem('pp_curtain', '1'); } catch { /* ignore */ }
    window.__ppNoLenis = true;
  });
};

for (const [w, h] of [[360, 800], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await skipCurtain(page);
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, `home-top-${w}.png`) });
  await page.locator('header').first().screenshot({ path: path.join(OUT, `topbar-${w}.png`) });
  const hero = page.locator('[data-scene="hero"]').first();
  await hero.screenshot({ path: path.join(OUT, `hero-${w}.png`) });
  await page.locator('[data-scene="hero"] .btn-row').first().screenshot({ path: path.join(OUT, `hero-buttons-${w}.png`) });
  // mobile menu (wait past the 450ms lite transition)
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT, `mobile-menu-${w}.png`) });
  await page.close();

  const p2 = await browser.newPage({ viewport: { width: w, height: h } });
  await skipCurtain(p2);
  await p2.goto(`${BASE}/products`, { waitUntil: 'networkidle' });
  await p2.waitForFunction(() => document.fonts.status === 'loaded');
  await p2.waitForTimeout(400);
  await p2.screenshot({ path: path.join(OUT, `inner-products-${w}.png`) });
  await p2.close();
}

// desktop reference
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await skipCurtain(page);
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, 'home-top-1440.png') });
  await page.locator('header').first().screenshot({ path: path.join(OUT, 'topbar-1440.png') });
  await page.locator('[data-scene="hero"]').first().screenshot({ path: path.join(OUT, 'hero-1440.png') });
  await page.locator('[data-scene="hero"] .btn-row').first().screenshot({ path: path.join(OUT, 'hero-buttons-1440.png') });
  await page.goto(`${BASE}/products`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT, 'inner-products-1440.png') });
  await page.close();
}

await browser.close();
console.log('after screenshots written to', OUT);
