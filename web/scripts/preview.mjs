import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const BASE = process.env.BASE_URL || 'http://localhost:3000';
const OUT = path.join(process.cwd(), 'proof');
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const errors = [];

const VIEWPORTS = [
  { w: 390, h: 844, name: 'mobile' },
  { w: 768, h: 1024, name: 'tablet' },
  { w: 1440, h: 900, name: 'desktop' },
  { w: 1920, h: 1080, name: 'wide' },
];

for (const { w, h, name } of VIEWPORTS) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`[${name}] ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`[${name}] pageerror ${e.message}`));
  await page.addInitScript(() => {
    try { sessionStorage.setItem('pp_curtain', '1'); } catch { /* ignore */ }
  });
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT, `home-${name}-top.png`) });

  const scenes = await page.$$eval('[data-scene]', (els) => [...new Set(els.map((e) => e.dataset.scene))]);
  for (const scene of scenes) {
    await page.evaluate((id) => {
      const el = document.querySelector(`[data-scene="${id}"]`);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, Math.max(0, top - 40));
    }, scene);
    await page.waitForTimeout(650);
    await page.screenshot({ path: path.join(OUT, `home-${name}-${scene}.png`) });
  }
  await page.close();
}

// Mega menu (desktop)
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.getByRole('button', { name: /Products/ }).first().hover();
  await page.waitForTimeout(700);
  await page.mouse.move(720, 190);
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(OUT, 'overlay-megamenu.png') });
  await page.close();
}

// Mobile menu
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.waitForTimeout(800);
  await page.mouse.move(8, 820);
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(OUT, 'overlay-mobilemenu.png') });
  await page.getByRole('button', { name: /Products/ }).first().click();
  await page.waitForTimeout(500);
  await page.mouse.move(8, 820);
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(OUT, 'overlay-mobilemenu-accordion.png') });
  await page.close();
}

// Route wedge + inner page
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.evaluate(() => window.scrollTo(0, 900));
  await page.waitForTimeout(500);
  await page.mouse.move(8, 880);
  await page.getByRole('link', { name: 'Explore products' }).click();
  let prev = 0;
  for (const t of [200, 400, 600, 850]) {
    await page.waitForTimeout(t - prev);
    prev = t;
    await page.screenshot({ path: path.join(OUT, `overlay-route-wedge-${t}.png`) });
  }
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT, 'page-products.png') });
  await page.close();
}

// Page-load curtain (fresh session)
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(420);
  await page.screenshot({ path: path.join(OUT, 'overlay-curtain.png') });
  await page.close();
}

await browser.close();
console.log(`Screenshots → ${OUT}`);
console.log(errors.length ? `Console errors:\n${errors.join('\n')}` : 'No console errors');
