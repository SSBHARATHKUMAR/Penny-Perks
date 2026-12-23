import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE_URL || 'http://localhost:3000';
const OUT = path.join(process.cwd(), 'proof', 'polish');
fs.mkdirSync(OUT, { recursive: true });

const ROUTES = [
  '/', '/products', '/products/pos', '/products/lms', '/solutions', '/solutions/restaurants',
  '/solutions/education', '/services', '/customers', '/about', '/team', '/careers', '/contact',
  '/privacy', '/terms', '/refunds', '/technology', '/trust',
];

const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch();
const result = { generatedAt: new Date().toISOString(), base: BASE, pages: { desktop: [], mobile: [] }, blocked: {}, notes: {} };

for (const key of ['desktop', 'mobile']) {
  for (const route of ROUTES) {
    const mobile = key === 'mobile';
    const context = await browser.newContext({
      viewport: VIEWPORTS[key],
      ...(mobile ? { isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : {}),
    });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
    page.on('pageerror', (e) => consoleErrors.push(`pageerror: ${e.message}`));
    await page.addInitScript(() => {
      try { sessionStorage.setItem('pp_curtain', '1'); } catch { /* ignore */ }
      window.__ppNoLenis = true;
      window.__audit = { longtasks: [], shifts: [] };
      try {
        new PerformanceObserver((list) => {
          for (const e of list.getEntries()) window.__audit.longtasks.push({ start: e.startTime, dur: e.duration });
        }).observe({ type: 'longtask', buffered: true });
      } catch { /* ignore */ }
      try {
        new PerformanceObserver((list) => {
          for (const e of list.getEntries()) if (!e.hadRecentInput) window.__audit.shifts.push({ value: e.value, start: e.startTime });
        }).observe({ type: 'layout-shift', buffered: true });
      } catch { /* ignore */ }
    });

    process.stdout.write(`PERF ${key} ${route} ... `);
    try {
      const t0 = Date.now();
      await page.goto(`${BASE}${route}`, { waitUntil: 'load', timeout: 45000 });
      const loadMs = Date.now() - t0;
      await page.waitForFunction(() => document.fonts.status === 'loaded', null, { timeout: 8000 }).catch(() => {});
      await sleep(550);

      const fps = await page.evaluate(() => new Promise((resolve) => {
        const start = performance.now();
        let frames = 0;
        let last = start;
        let maxGap = 0;
        const duration = 2200;
        const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const step = (now) => {
          if (now - start > 32) {
            frames++;
            maxGap = Math.max(maxGap, now - last);
            last = now;
            const p = Math.min(1, (now - start) / 1800);
            window.scrollTo(0, maxY * p);
          }
          if (now - start < duration) requestAnimationFrame(step);
          else {
            window.scrollTo(0, 0);
            resolve({
              avgFps: Math.round((frames / ((now - start) / 1000)) * 10) / 10,
              frames,
              sampleMs: Math.round(now - start),
              maxFrameGapMs: Math.round(maxGap * 10) / 10,
              scrollTravel: Math.round(maxY),
            });
          }
        };
        requestAnimationFrame(step);
      }));

      const audit = await page.evaluate(() => {
        const lt = window.__audit.longtasks;
        const worst = lt.reduce((a, b) => (b.dur > a ? b.dur : a), 0);
        const main = document.querySelector('main');
        const mr = main?.getBoundingClientRect();
        const cs = main ? getComputedStyle(main) : null;
        const nav = performance.getEntriesByType('navigation')[0];
        return {
          longtasks: lt.length,
          worstLongTaskMs: Math.round(worst * 10) / 10,
          longTaskTotalMs: Math.round(lt.reduce((a, b) => a + b.dur, 0)),
          clsObserved: Math.round(window.__audit.shifts.reduce((a, b) => a + b.value, 0) * 10000) / 10000,
          domContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
          loadEventMs: nav ? Math.round(nav.loadEventEnd) : null,
          mainTextLen: main ? main.innerText.trim().length : 0,
          mainVisible: !!(main && mr && mr.height > 150 && cs.visibility === 'visible' && parseFloat(cs.opacity) > 0.9),
          curtainPresent: !!document.querySelector('.curtain'),
          wedgePresent: !!document.querySelector('.route-wedge'),
        };
      });

      const entry = {
        route,
        loadMs,
        ...audit,
        ...fps,
        consoleErrors,
        pass: {
          noConsoleErrors: consoleErrors.length === 0,
          noLongTaskOver1600: audit.worstLongTaskMs <= 1600,
          mainVisible: audit.mainVisible && !audit.curtainPresent && !audit.wedgePresent,
          fpsAtLeast45: fps.avgFps >= 45,
        },
      };
      result.pages[key].push(entry);
      console.log(`fps ${entry.avgFps} · worstLT ${entry.worstLongTaskMs}ms · errors ${consoleErrors.length}`);
    } catch (e) {
      console.log('ERROR', e.message);
      result.pages[key].push({ route, error: e.message, consoleErrors });
    }
    await context.close();
  }
}

// Content-blocking gates: first-visit curtain + client route wedge.
for (const key of ['desktop', 'mobile']) {
  const mobile = key === 'mobile';
  const context = await browser.newContext({
    viewport: VIEWPORTS[key],
    ...(mobile ? { isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : {}),
  });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.addInitScript(() => { window.__ppNoLenis = true; });

  const t0 = Date.now();
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
  let curtainSeen = true;
  try { await page.waitForSelector('.curtain', { timeout: 3000 }); } catch { curtainSeen = false; }
  const curtainAppearedMs = Date.now() - t0;
  let visualUncoverMs = null;
  if (curtainSeen) {
    try {
      await page.waitForFunction(() => {
        const c = document.querySelector('.curtain');
        if (!c) return true;
        const ps = [...c.querySelectorAll('.curtain-panel')];
        return ps.length > 0 && ps.every((p) => p.getBoundingClientRect().bottom <= 0.5);
      }, null, { polling: 20, timeout: 4000 });
      visualUncoverMs = Date.now() - t0;
    } catch { /* ignore */ }
  }
  let curtainRemovedMs = null;
  try {
    await page.waitForFunction(() => !document.querySelector('.curtain'), null, { polling: 20, timeout: 4000 });
    curtainRemovedMs = Date.now() - t0;
  } catch { /* ignore */ }
  await page.waitForFunction(() => document.fonts.status === 'loaded', null, { timeout: 6000 }).catch(() => {});
  await sleep(200);
  const mainGate = await page.evaluate(() => {
    const main = document.querySelector('main');
    const r = main?.getBoundingClientRect();
    const cs = main ? getComputedStyle(main) : null;
    return { len: main?.innerText.length || 0, h: r ? Math.round(r.height) : 0, opacity: cs?.opacity, visibility: cs?.visibility };
  });

  // Client-side route change wedge, fresh page with curtain skipped.
  await page.addInitScript(() => { try { sessionStorage.setItem('pp_curtain', '1'); } catch { /* ignore */ } });
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await sleep(1500);
  const rt0 = Date.now();
  await page.locator('[data-scene="hero"] .btn[href="/products"]').first().click();
  await page.waitForSelector('.route-wedge', { timeout: 2500 }).catch(() => {});
  const wedgeAppearedMs = Date.now() - rt0;
  let wedgeRemovedMs = null;
  try {
    await page.waitForFunction(() => !document.querySelector('.route-wedge') && location.pathname === '/products', null, { polling: 20, timeout: 4000 });
    wedgeRemovedMs = Date.now() - rt0;
  } catch { /* ignore */ }
  const navPath = await page.evaluate(() => location.pathname);

  result.blocked[key] = {
    curtainSeen,
    curtainAppearedFromNavMs: curtainAppearedMs,
    curtainVisualUncoverFromNavMs: visualUncoverMs,
    curtainRemovedFromNavMs: curtainRemovedMs,
    curtainHoldRemovedFromAppearMs: curtainSeen && curtainRemovedMs ? Math.max(0, curtainRemovedMs - curtainAppearedMs) : null,
    visualUncoverFromAppearMs: curtainSeen && visualUncoverMs ? Math.max(0, visualUncoverMs - curtainAppearedMs) : null,
    mainAtGate: mainGate,
    routeWedgeAppearedMs: wedgeAppearedMs,
    routeWedgeRemovedMs: wedgeRemovedMs,
    routePath: navPath,
    consoleErrors: errors,
    contentBlockedOver1600:
      (visualUncoverMs != null && visualUncoverMs > 1600) ||
      (curtainRemovedMs != null && visualUncoverMs == null && curtainRemovedMs > 1600) ||
      (wedgeRemovedMs != null && wedgeRemovedMs > 1600),
  };
  await context.close();
}

await browser.close();
fs.writeFileSync(path.join(OUT, 'perf.json'), JSON.stringify(result, null, 2));
console.log('wrote', path.join(OUT, 'perf.json'));
