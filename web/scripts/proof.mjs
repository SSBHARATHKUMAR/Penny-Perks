import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const BASE = process.env.BASE_URL || 'http://localhost:3100';
const OUT = path.join(process.cwd(), 'proof');
fs.mkdirSync(OUT, { recursive: true });

const SCENES = ['hero', 'capabilities', 'products', 'posflow', 'work', 'contact'];
const STEPS = [0.02, 0.25, 0.5, 0.75, 0.98];
const summary = [];

const browser = await chromium.launch();

for (const width of [390, 1440]) {
  const height = width === 390 ? 844 : 900;
  const page = await browser.newPage({ viewport: { width, height } });
  const cdp = await page.context().newCDPSession(page);
  if (width === 390) await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.addInitScript(() => {
    try { sessionStorage.setItem('pp_curtain', '1'); } catch { /* ignore */ }
    window.__ppNoLenis = true;
    window.__lt = [];
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) window.__lt.push({ dur: Math.round(e.duration), start: Math.round(e.startTime) });
    }).observe({ type: 'longtask', buffered: true });
  });
  await page.goto(BASE);
  await page.waitForFunction(() => document.fonts.status === 'loaded');

  for (const scene of SCENES) {
    const frames = [];
    const longTasksBefore = await page.evaluate(() => window.__lt.length);
    for (const progress of STEPS) {
      await page.evaluate(({ id, progress }) => {
        const el = document.querySelector(`[data-scene="${id}"]`);
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY;
        const total = el.offsetHeight - window.innerHeight;
        window.scrollTo(0, top + Math.max(0, total) * progress);
      }, { id: scene, progress });
      await page.waitForTimeout(1300);
      const file = path.join(OUT, `${scene}-${width}-${Math.round(progress * 100)}.png`);
      await page.screenshot({ path: file });
      frames.push(path.relative(process.cwd(), file));
    }
    const fps = await page.evaluate(() => new Promise((resolve) => {
      let n = 0;
      const t0 = performance.now();
      const f = (t) => {
        n++;
        if (t - t0 < 1500) requestAnimationFrame(f);
        else resolve(Math.round((n / ((t - t0) / 1000)) * 10) / 10);
      };
      requestAnimationFrame(f);
    }));
    const tasks = await page.evaluate((from) => window.__lt.slice(from), longTasksBefore);
    summary.push({ width, scene, fps, frames, longTasks: tasks.length, worstTask: tasks.reduce((m, t) => Math.max(m, t.dur), 0) });
    console.log(`${scene} @${width}: fps ${fps}, long tasks ${tasks.length}, worst ${tasks.reduce((m, t) => Math.max(m, t.dur), 0)}ms`);
  }
  await page.close();
}

await browser.close();
fs.writeFileSync(path.join(OUT, 'summary.json'), JSON.stringify(summary, null, 2));
console.log(`\nSaved ${summary.length} rows to proof/summary.json`);
