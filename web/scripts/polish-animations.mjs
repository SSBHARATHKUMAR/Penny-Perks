import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE_URL || 'http://localhost:3000';
const OUT = path.join(process.cwd(), 'proof', 'polish');
const FRAMES = path.join(OUT, 'frames');
fs.mkdirSync(FRAMES, { recursive: true });

const RESULTS = {};
for (const key of ['desktop', 'mobile']) RESULTS[key] = {};

const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 } },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function withPage(browser, key, opts = {}, fn) {
  const context = await browser.newContext({ ...VIEWPORTS[key], ...opts });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  try {
    return await fn({ context, page, errors });
  } finally {
    await context.close().catch(() => {});
  }
}

function makeRecorder(row, key) {
  const dir = path.join(FRAMES, row, key);
  fs.mkdirSync(dir, { recursive: true });
  const frames = [];
  const metrics = [];
  const errors = [];
  return {
    dir, frames, metrics, errors,
    snap: async (page, name, clip) => {
      const file = path.join(dir, `${name}.jpg`);
      await page.screenshot({ path: file, type: 'jpeg', quality: 82, ...(clip ? { clip } : {}) });
      frames.push(path.relative(OUT, file).replace(/\\/g, '/'));
    },
    record: (label, value) => metrics.push({ label, value }),
    finish: (extra = {}) => ({ frames, metrics, errors, ...extra }),
  };
}

async function gotoReady(page, route, opts = {}) {
  const skip = opts.skipCurtain !== false;
  if (skip) {
    await page.addInitScript(() => {
      try { sessionStorage.setItem('pp_curtain', '1'); } catch { /* ignore */ }
      window.__ppNoLenis = true;
    });
  }
  await page.goto(`${BASE}${route}`, { waitUntil: opts.waitUntil || 'networkidle' });
  await page.waitForFunction(() => document.fonts.status === 'loaded').catch(() => {});
  await page.waitForTimeout(opts.settle ?? 350);
}

const clipAround = (x, y, w = 260, h = 190, vw = 1440, vh = 900) => {
  const left = Math.max(0, Math.min(vw - w, x - w / 2));
  const top = Math.max(0, Math.min(vh - h, y - h / 2));
  return { x: Math.round(left), y: Math.round(top), width: w, height: h };
};

const clampClip = (rect, pad, vw, vh) => {
  const x = Math.max(0, rect.x - pad);
  const y = Math.max(0, rect.y - pad);
  const width = Math.min(vw - x, rect.width + pad * 2);
  const height = Math.min(vh - y, Math.max(20, rect.height + pad * 2));
  return { x: Math.round(x), y: Math.round(y), width: Math.round(width), height: Math.round(height) };
};

const SCENES = {
  async curtain(browser, key) {
    const rec = makeRecorder('curtain', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await page.addInitScript(() => { window.__ppNoLenis = true; });
      await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
      const present = await page.waitForSelector('.curtain', { timeout: 4000 }).then(() => true).catch(() => false);
      rec.record('curtainPresentOnLoad', present);
      if (!present) { errors.push('curtain never appeared'); return; }
      const start = Date.now();
      const targets = key === 'mobile' ? [0, 150, 350, 600, 860, 1150] : [0, 200, 450, 750, 1050, 1350, 1650];
      for (let i = 0; i < targets.length; i++) {
        const t = targets[i];
        await sleep(Math.max(0, t - (Date.now() - start)));
        const state = await page.evaluate(() => {
          const curtain = document.querySelector('.curtain');
          const panel = document.querySelector('.curtain-panel');
          const path = document.querySelector('.curtain-logo path');
          if (!curtain) return { present: false };
          const pcs = panel ? getComputedStyle(panel) : null;
          const lcs = getComputedStyle(document.querySelector('.curtain-logo'));
          return {
            present: true,
            panelTransform: pcs?.transform,
            logoOpacity: lcs.opacity,
            pathDashOffset: path ? getComputedStyle(path).strokeDashoffset : null,
          };
        });
        await rec.snap(page, `${String(i).padStart(2, '0')}-t${t}ms`);
        rec.record(`t=${t}ms`, state);
      }
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Fresh context, no sessionStorage skip. Mobile lite hold 950ms; desktop 1500ms.' });
  },

  async routeWipe(browser, key) {
    const rec = makeRecorder('route-wipe', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await gotoReady(page, '/');
      await page.waitForTimeout(1500);
      await page.locator('[data-scene="hero"] .btn[href="/products"]').first().click();
      const seen = await page.waitForSelector('.route-wedge', { timeout: 3000 }).then(() => true).catch(() => false);
      rec.record('wedgeAttached', seen);
      if (!seen) { errors.push('route wedge never appeared'); return; }
      const start = Date.now();
      const targets = key === 'mobile' ? [0, 120, 300, 500, 800, 1100] : [0, 180, 420, 700, 1050, 1450];
      for (let i = 0; i < targets.length; i++) {
        const t = targets[i];
        await sleep(Math.max(0, t - (Date.now() - start)));
        const state = await page.evaluate(() => {
          const w = document.querySelector('.route-wedge');
          const b = document.querySelector('.route-wedge-back');
          return {
            present: !!w,
            path: location.pathname,
            wedgeClip: w ? getComputedStyle(w).clipPath : null,
            backClip: b ? getComputedStyle(b).clipPath : null,
          };
        });
        await rec.snap(page, `${String(i).padStart(2, '0')}-t${t}ms`);
        rec.record(`t=${t}ms`, state);
      }
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Client-side navigation from home hero to /products.' });
  },

  async menuOverlay(browser, key) {
    const rec = makeRecorder('menu-overlay', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await gotoReady(page, '/');
      if (key === 'desktop') {
        const state = await page.evaluate(() => ({
          burgerVisible: !!document.querySelector('.nav-bar button[aria-controls="mobile-nav"]')?.offsetParent,
          overlayDisplay: getComputedStyle(document.querySelector('#mobile-nav')).display,
          overlayOpen: document.querySelector('#mobile-nav').classList.contains('open'),
        }));
        await rec.snap(page, '00-desktop-overlay-hidden');
        rec.record('desktop', state);
        return;
      }
      await page.getByRole('button', { name: 'Open menu' }).click();
      const opened = await page.waitForSelector('.menu-overlay.open', { timeout: 3000 }).then(() => true).catch(() => false);
      rec.record('opened', opened);
      if (!opened) { errors.push('mobile menu did not open'); return; }
      const start = Date.now();
      const targets = [0, 110, 240, 400, 560, 760];
      for (let i = 0; i < targets.length; i++) {
        const t = targets[i];
        await sleep(Math.max(0, t - (Date.now() - start)));
        const state = await page.evaluate(() => {
          const o = document.querySelector('#mobile-nav');
          const l = o.querySelector('.menu-link');
          return {
            open: o.classList.contains('open'),
            clipPath: getComputedStyle(o).clipPath,
            linkOpacity: l ? getComputedStyle(l).opacity : null,
            linkTransform: l ? getComputedStyle(l).transform : null,
            height: Math.round(o.getBoundingClientRect().height),
          };
        });
        await rec.snap(page, `${String(i).padStart(2, '0')}-t${t}ms`);
        rec.record(`t=${t}ms`, state);
      }
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Desktop: overlay hidden at 1440 by design. Mobile: circle clip-path + staggered links (lite timing).' });
  },

  async megaMenu(browser, key) {
    const rec = makeRecorder('mega-menu', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await gotoReady(page, '/');
      if (key === 'desktop') {
        await page.getByRole('button', { name: 'Products' }).click();
        await page.waitForSelector('#mega-products.open', { timeout: 2500 });
        const start = Date.now();
        const targets = [0, 90, 200, 380, 620, 850];
        for (let i = 0; i < targets.length; i++) {
          const t = targets[i];
          await sleep(Math.max(0, t - (Date.now() - start)));
          const state = await page.evaluate(() => {
            const p = document.querySelector('#mega-products');
            const item = p.querySelector('.mega-item');
            return {
              open: p.classList.contains('open'),
              opacity: getComputedStyle(p).opacity,
              transform: getComputedStyle(p).transform,
              panelHeight: Math.round(p.getBoundingClientRect().height),
              itemOpacity: item ? getComputedStyle(item).opacity : null,
              itemTransform: item ? getComputedStyle(item).transform : null,
            };
          });
          await rec.snap(page, `${String(i).padStart(2, '0')}-t${t}ms`);
          rec.record(`t=${t}ms`, state);
        }
      } else {
        await page.getByRole('button', { name: 'Open menu' }).click();
        await page.waitForSelector('.menu-overlay.open');
        await page.waitForTimeout(550);
        await rec.snap(page, '00-accordion-closed');
        await page.locator('#mobile-nav nav button').first().click();
        const start = Date.now();
        for (const [i, t] of [0, 150, 350, 550].entries()) {
          await sleep(Math.max(0, t - (Date.now() - start)));
          const state = await page.evaluate(() => {
            const panel = document.querySelector('#mobile-products');
            return {
              display: getComputedStyle(panel).display,
              height: Math.round(panel.getBoundingClientRect().height),
              links: panel.querySelectorAll('a').length,
            };
          });
          await rec.snap(page, `${String(i + 1).padStart(2, '0')}-accordion-t${t}ms`);
          rec.record(`t=${t}ms`, state);
        }
      }
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Desktop Products mega-panel; mobile Products accordion inside the menu overlay.' });
  },

  async headlineReveal(browser, key) {
    const rec = makeRecorder('headline-reveal', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await page.addInitScript(() => {
        try { sessionStorage.setItem('pp_curtain', '1'); } catch { /* ignore */ }
        window.__ppNoLenis = true;
      });
      await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.mask-line', { timeout: 5000 });
      await page.waitForFunction(() => document.querySelector('.mask-line')?.classList.contains('is-revealed'), null, { timeout: 4000 }).catch(() => {});
      const start = Date.now();
      const targets = [0, 110, 260, 480, 760, 1080, 1350];
      for (let i = 0; i < targets.length; i++) {
        const t = targets[i];
        await sleep(Math.max(0, t - (Date.now() - start)));
        const state = await page.evaluate(() => {
          const lines = [...document.querySelectorAll('[data-scene="hero"] .mask-line')];
          return lines.map((l) => {
            const inner = l.querySelector('.mask-inner');
            const after = getComputedStyle(inner, '::after');
            return {
              revealed: l.classList.contains('is-revealed'),
              transform: getComputedStyle(inner).transform,
              sweepTransform: after.transform,
              sweepOpacity: after.opacity,
            };
          });
        });
        await rec.snap(page, `${String(i).padStart(2, '0')}-t${t}ms`);
        rec.record(`t=${t}ms`, state);
      }
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Two-line hero headline: translateY(112%) -> 0 with staggered orange sweep.' });
  },

  async imageReveal(browser, key) {
    const rec = makeRecorder('image-reveal', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await gotoReady(page, '/');
      await page.evaluate(() => {
        const el = document.querySelector('[data-scene="work"] .reveal');
        el?.scrollIntoView({ block: 'center' });
      });
      await page.waitForFunction(() => document.querySelector('[data-scene="work"] .reveal')?.classList.contains('is-visible'), null, { timeout: 2500 }).catch(() => {});
      const start = Date.now();
      const targets = [0, 130, 320, 600, 900, 1250, 1550];
      for (let i = 0; i < targets.length; i++) {
        const t = targets[i];
        await sleep(Math.max(0, t - (Date.now() - start)));
        const state = await page.evaluate(() => {
          const wrap = document.querySelector('[data-scene="work"] .reveal');
          const img = wrap.querySelector('.img-reveal');
          const after = getComputedStyle(img, '::after');
          const imgEl = wrap.querySelector('img');
          return {
            wrapperVisible: wrap.classList.contains('is-visible'),
            wrapperTransform: getComputedStyle(wrap).transform,
            overlayClip: after.clipPath,
            imageTransform: imgEl ? getComputedStyle(imgEl).transform : null,
          };
        });
        await rec.snap(page, `${String(i).padStart(2, '0')}-t${t}ms`);
        rec.record(`t=${t}ms`, state);
      }
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Work-slider first card: wrapper lift + orange clip-path overlay + image scale 1.15 -> 1.' });
  },

  async spotlight(browser, key) {
    const rec = makeRecorder('spotlight', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await gotoReady(page, '/');
      const read = () => page.evaluate(() => {
        const sp = document.querySelector('.spotlight');
        const root = getComputedStyle(document.documentElement);
        return {
          classOn: sp?.classList.contains('on'),
          sx: root.getPropertyValue('--sx').trim(),
          sy: root.getPropertyValue('--sy').trim(),
          opacity: sp ? getComputedStyle(sp).opacity : null,
        };
      });
      await rec.snap(page, '00-initial');
      rec.record('initial', await read());
      if (key === 'desktop') {
        await page.mouse.move(320, 420);
        await page.waitForTimeout(120);
        await rec.snap(page, '01-move-a');
        rec.record('moveA', await read());
        await page.mouse.move(1080, 660);
        await page.waitForTimeout(70);
        await rec.snap(page, '02-move-b-mid');
        rec.record('moveB-mid', await read());
        await page.waitForTimeout(520);
        await rec.snap(page, '03-move-b-settled');
        rec.record('moveB-settled', await read());
      } else {
        await page.touchscreen.tap(210, 420);
        await page.waitForTimeout(300);
        await rec.snap(page, '01-touch');
        rec.record('touch', await read());
      }
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Desktop damped orange spotlight follows pointer and lights spot-cards. Touch/lite: listener not attached.' });
  },

  async cursor(browser, key) {
    const rec = makeRecorder('cursor', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await gotoReady(page, '/');
      const read = () => page.evaluate(() => {
        const layer = document.querySelector('.cursor-layer');
        const ring = document.querySelector('.cursor-ring');
        const inner = document.querySelector('.cursor-ring-inner');
        const label = document.querySelector('.cursor-label');
        return {
          layerDisplay: getComputedStyle(layer).display,
          visible: layer.classList.contains('is-visible'),
          hidden: layer.classList.contains('is-hidden'),
          bodyActive: document.body.classList.contains('cursor-active'),
          bodyCursor: getComputedStyle(document.body).cursor,
          label: label?.textContent,
          active: ring?.classList.contains('is-active'),
          button: ring?.classList.contains('is-button'),
          down: ring?.classList.contains('is-down'),
          innerWidth: inner ? Math.round(inner.getBoundingClientRect().width * 10) / 10 : null,
          innerBlend: inner ? getComputedStyle(inner).mixBlendMode : null,
          innerBackground: inner ? getComputedStyle(inner).backgroundImage : null,
          dotTransform: getComputedStyle(document.querySelector('.cursor-dot')).transform,
          ringTransform: getComputedStyle(document.querySelector('.cursor-ring')).transform,
        };
      });
      if (key === 'desktop') {
        await rec.snap(page, '00-initial');
        rec.record('initial', await read());
        await page.waitForTimeout(1500);
        await page.mouse.move(240, 220);
        await page.waitForTimeout(80);
        await rec.snap(page, '01-pointer', clipAround(240, 220));
        rec.record('pointer', await read());
        await page.mouse.move(920, 560);
        await rec.snap(page, '02-jump-lag', clipAround(920, 560));
        rec.record('jumpImmediate', await read());
        await page.waitForTimeout(620);
        await rec.snap(page, '03-jump-settled', clipAround(920, 560));
        rec.record('jumpSettled', await read());
        const logo = await page.locator('.nav-bar a[aria-label="Penny Perks home"]').boundingBox();
        await page.mouse.move(logo.x + 24, logo.y + 24);
        await page.waitForTimeout(360);
        await rec.snap(page, '04-link-view', clipAround(logo.x + 24, logo.y + 24));
        rec.record('link', await read());
        const primary = await page.locator('[data-scene="hero"] .btn-primary').first().boundingBox();
        await page.mouse.move(primary.x + primary.width / 2, primary.y + primary.height / 2);
        await page.waitForTimeout(360);
        await rec.snap(page, '05-button-disc', clipAround(primary.x + primary.width / 2, primary.y + primary.height / 2));
        rec.record('button', await read());
        await page.mouse.down();
        await page.waitForTimeout(300);
        await rec.snap(page, '06-press-down', clipAround(primary.x + primary.width / 2, primary.y + primary.height / 2));
        await rec.record('pressed', await read());
        await page.mouse.move(1100, 260);
        await page.waitForTimeout(80);
        await page.mouse.up();
        await page.waitForTimeout(350);

        await page.locator('[data-scene="work"]').scrollIntoViewIfNeeded();
        await page.waitForTimeout(800);
        const track = await page.locator('[data-scene="work"] .snap-track').boundingBox();
        const tx = track.x + 200;
        const ty = Math.min(700, track.y + 130);
        await page.mouse.move(tx, ty);
        await page.waitForTimeout(360);
        await rec.snap(page, '07-slider-drag', clipAround(tx, ty));
        rec.record('slider', await read());
        const nextBtn = await page.locator('[data-scene="work"] button[aria-label="Next project"]').boundingBox();
        const nx = nextBtn.x + nextBtn.width / 2;
        const ny = nextBtn.y + nextBtn.height / 2;
        await page.mouse.move(nx, ny);
        await page.waitForTimeout(360);
        await rec.snap(page, '08-slider-next', clipAround(nx, ny));
        rec.record('next', await read());

        await page.goto(`${BASE}/contact`, { waitUntil: 'networkidle' });
        await page.waitForFunction(() => document.fonts.status === 'loaded');
        await page.locator('#name-Contact\\ page').scrollIntoViewIfNeeded();
        await page.waitForTimeout(250);
        const input = await page.locator('#name-Contact\\ page').boundingBox();
        await page.mouse.move(input.x + 70, input.y + 20);
        await page.waitForTimeout(150);
        await rec.snap(page, '09-text-input-restore', clipAround(input.x + 70, input.y + 20));
        rec.record('textInput', {
          ...(await read()),
          inputCursor: await page.locator('#name-Contact\\ page').evaluate((el) => getComputedStyle(el).cursor),
        });
        await page.evaluate(() => document.dispatchEvent(new PointerEvent('pointerleave')));
        await rec.snap(page, '10-leave-hidden', clipAround(input.x + 70, input.y + 20));
        rec.record('pointerLeave', await read());
      } else {
        await rec.snap(page, '00-touch-initial');
        rec.record('initial', await read());
        await page.touchscreen.tap(200, 320);
        await page.waitForTimeout(300);
        await rec.snap(page, '01-after-tap');
        rec.record('afterTap', await read());
      }
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Desktop fine pointer: 10px dot, damped 36px ring, 64px View/Drag/Next states, orange button disc, text-input restore. Touch: disabled.' });
  },

  async meshBackground(browser, key) {
    const rec = makeRecorder('mesh-background', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await gotoReady(page, '/');
      const read = () => page.evaluate(() => ({
        scrollY: Math.round(window.scrollY),
        a: document.querySelector('.mesh-blob-a')?.style.transform,
        b: document.querySelector('.mesh-blob-b')?.style.transform,
        c: document.querySelector('.mesh-blob-c')?.style.transform,
      }));
      await rec.snap(page, '00-top');
      rec.record('top', await read());
      const max = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
      await page.evaluate((y) => window.scrollTo(0, y), Math.round(max * 0.5));
      await page.waitForTimeout(650);
      await rec.snap(page, '01-mid');
      rec.record('mid', await read());
      await page.evaluate((y) => window.scrollTo(0, y), max);
      await page.waitForTimeout(850);
      await rec.snap(page, '02-bottom');
      rec.record('bottom', await read());
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(700);
      await rec.snap(page, '03-back-top');
      rec.record('backTop', await read());
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Three fixed mesh blobs parallax with damped scroll progress.' });
  },

  async counters(browser, key) {
    const rec = makeRecorder('counters', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await gotoReady(page, '/');
      await page.evaluate(() => {
        const el = document.querySelector('[data-scene="counters"]');
        window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top - window.innerHeight * 0.35);
      });
      const start = Date.now();
      const targets = [0, 180, 450, 800, 1150, 1450, 1700, 2100];
      for (let i = 0; i < targets.length; i++) {
        const t = targets[i];
        await sleep(Math.max(0, t - (Date.now() - start)));
        const state = await page.evaluate(() => {
          const sec = document.querySelector('[data-scene="counters"]');
          const vals = [...sec.querySelectorAll('.display span[aria-hidden="true"]')].map((s) => s.textContent.trim());
          const pulses = sec.querySelectorAll('.counter-ring.pulse').length;
          return { values: vals, pulses };
        });
        await rec.snap(page, `${String(i).padStart(2, '0')}-t${t}ms`);
        rec.record(`t=${t}ms`, state);
      }
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Count-up values ease out on view and land with pulse ring.' });
  },

  async marquee(browser, key) {
    const rec = makeRecorder('marquee', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await gotoReady(page, '/');
      await page.evaluate(() => {
        const el = document.querySelector('[data-scene="trust"]');
        window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top - 180);
      });
      await page.waitForTimeout(300);
      const read = () => page.evaluate(() => {
        const t = document.querySelector('.marquee-track');
        const cs = getComputedStyle(t);
        return { transform: cs.transform, animationDuration: cs.animationDuration, boost: getComputedStyle(t).getPropertyValue('--marquee-boost').trim() };
      });
      const start = Date.now();
      for (const [i, t] of [0, 350, 750, 1150, 1550].entries()) {
        await sleep(Math.max(0, t - (Date.now() - start)));
        await rec.snap(page, `${String(i).padStart(2, '0')}-t${t}ms`);
        rec.record(`t=${t}ms`, await read());
      }
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Supported-by marquee translateX changes over time.' });
  },

  async stepper(browser, key) {
    const rec = makeRecorder('stepper', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await gotoReady(page, '/');
      const progressions = [0.05, 0.5, 1];
      for (let i = 0; i < progressions.length; i++) {
        const p = progressions[i];
        await page.evaluate((target) => {
          const sec = document.querySelector('[data-scene="howitworks"]');
          const track = sec.querySelector('[data-step-line]').parentElement;
          const top = sec.getBoundingClientRect().top + window.scrollY;
          const h = track.getBoundingClientRect().height;
          const rTop = window.innerHeight * 0.82 - target * h * 0.9;
          const y = top + (track.getBoundingClientRect().top - sec.getBoundingClientRect().top) - rTop;
          window.scrollTo(0, Math.max(0, y));
        }, p);
        await page.waitForTimeout(420);
        const state = await page.evaluate(() => {
          const track = document.querySelector('[data-scene="howitworks"] [data-step-line]').parentElement;
          const line = track.querySelector('[data-step-line]');
          return {
            scrollY: Math.round(window.scrollY),
            stepProgress: getComputedStyle(line).getPropertyValue('--step-p').trim(),
            lineTransform: getComputedStyle(line).transform,
            stepsOn: [...track.querySelectorAll('[data-step]')].map((el) => el.classList.contains('is-on')),
          };
        });
        await rec.snap(page, `${String(i).padStart(2, '0')}-p${Math.round(p * 100)}`);
        rec.record(`progress~${p}`, state);
      }
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'How-it-works vertical orange line scales with scroll; step dots light in sequence.' });
  },

  async cardHover(browser, key) {
    const rec = makeRecorder('card-hover', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await gotoReady(page, '/');
      await page.evaluate(() => {
        const card = document.querySelector('[data-scene="products"] .hover-card');
        card?.scrollIntoView({ block: 'center' });
      });
      await page.waitForTimeout(900);
      const card = page.locator('[data-scene="products"] .hover-card').first();
      const box = await card.boundingBox();
      const read = () => card.evaluate((el) => {
        const ov = el.querySelector('.hover-overlay');
        const swap = el.querySelector('.swap');
        return {
          overlayTransform: getComputedStyle(ov).transform,
          swapColor: getComputedStyle(swap).color,
          cardTransform: getComputedStyle(el).transform,
          hovered: el.matches(':hover'),
          active: el.matches(':active'),
        };
      });
      await rec.snap(page, '00-before');
      rec.record('before', await read());
      if (key === 'desktop') {
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await page.waitForTimeout(140);
        await rec.snap(page, '01-hover-mid');
        rec.record('hoverMid', await read());
        await page.waitForTimeout(420);
        await rec.snap(page, '02-hover-settled');
        rec.record('hoverSettled', await read());
        await page.mouse.move(30, 500);
        await page.waitForTimeout(650);
        await rec.snap(page, '03-hover-out');
        rec.record('hoverOut', await read());
      } else {
        const x = box.x + box.width / 2;
        const y = box.y + box.height / 2;
        // Mobile emulation has (hover: none): pressing gives the active reveal.
        await page.mouse.move(x, y);
        await page.mouse.down();
        await page.waitForTimeout(150);
        await rec.snap(page, '01-press-mid');
        rec.record('pressMid', await read());
        await page.waitForTimeout(350);
        await rec.snap(page, '02-press-settled');
        rec.record('pressSettled', await read());
        await page.mouse.move(12, 12);
        await page.waitForTimeout(100);
        await page.mouse.up();
        await page.waitForTimeout(650);
        await rec.snap(page, '03-release');
        rec.record('release', await read());
        await page.waitForTimeout(100);
      }
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Desktop hover slides orange overlay up and flips copy colour; touch :active press state gives the same reveal.' });
  },

  async buttonTransitions(browser, key) {
    const rec = makeRecorder('button-transitions', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await gotoReady(page, '/');
      await page.waitForTimeout(1500);
      const primary = page.locator('[data-scene="hero"] .btn-primary').first();
      const secondary = page.locator('[data-scene="hero"] .btn-secondary').first();
      const box = await primary.boundingBox();
      const read = (loc, holder) => loc.evaluate((el, h) => {
        const cs = getComputedStyle(el);
        const arrow = el.querySelector('.arrow') || el.querySelector('span[aria-hidden="true"]:last-child');
        const after = getComputedStyle(el, '::after');
        return {
          transform: cs.transform,
          backgroundPosition: cs.backgroundPosition,
          boxShadow: cs.boxShadow,
          arrowTransform: arrow ? getComputedStyle(arrow).transform : null,
          sweepTransform: after.transform,
          sweepOpacity: after.opacity,
          height: el.getBoundingClientRect().height,
          width: Math.round(el.getBoundingClientRect().width * 10) / 10,
          holder: h,
        };
      }, holder || '');
      await rec.snap(page, '00-before');
      rec.record('before', await read(primary));
      if (key === 'desktop') {
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await page.waitForTimeout(130);
        await rec.snap(page, '01-primary-hover-mid');
        rec.record('primaryHoverMid', await read(primary));
        await page.waitForTimeout(250);
        await rec.snap(page, '02-primary-hover-250');
        rec.record('primaryHover250', await read(primary));
        await page.waitForTimeout(350);
        await rec.snap(page, '03-primary-hover-settled');
        rec.record('primaryHoverSettled', await read(primary));
        await page.mouse.down();
        await page.waitForTimeout(160);
        await rec.snap(page, '04-primary-press');
        rec.record('primaryPress', await read(primary));
        await page.mouse.move(1100, 260);
        await page.waitForTimeout(80);
        await page.mouse.up();
        await page.waitForTimeout(500);
        const sbox = await secondary.boundingBox();
        await page.mouse.move(sbox.x + sbox.width / 2, sbox.y + sbox.height / 2);
        await page.waitForTimeout(700);
        await rec.snap(page, '05-secondary-hover-settled');
        rec.record('secondaryHoverSettled', await read(secondary));
      } else {
        const x = box.x + box.width / 2;
        const y = box.y + box.height / 2;
        await page.mouse.move(x, y);
        await page.mouse.down();
        await page.waitForTimeout(160);
        await rec.snap(page, '01-primary-press');
        rec.record('primaryPress', await read(primary));
        await page.mouse.move(12, 820);
        await page.waitForTimeout(90);
        await page.mouse.up();
        await page.waitForTimeout(560);
        await rec.snap(page, '02-primary-release');
        rec.record('primaryRelease', await read(primary));
      }
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Primary: gradient position shift, light sweep, 2px lift + glow, arrow +4px, .97 press. Mobile: press state only.' });
  },

  async formSuccess(browser, key) {
    const rec = makeRecorder('form-success', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await gotoReady(page, '/contact');
      await page.locator('#name-Contact\\ page').fill('Asha');
      await page.locator('#business-Contact\\ page').fill('Kaveri Cafe');
      await page.locator('#phone-Contact\\ page').fill('+91 90000 00000');
      await page.locator('#city-Contact\\ page').fill('Coimbatore');
      await page.locator('#city-Contact\\ page').scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
      await rec.snap(page, '00-before-submit');
      const submit = page.locator('form button[type="submit"]').first();
      await submit.click();
      const attached = await page.waitForSelector('[role="status"]', { timeout: 2500 }).then(() => true).catch(() => false);
      rec.record('successAttached', attached);
      if (!attached) { errors.push('success message did not appear'); return; }
      const start = Date.now();
      for (const [i, t] of [0, 90, 220, 420, 700].entries()) {
        await sleep(Math.max(0, t - (Date.now() - start)));
        const state = await page.evaluate(() => {
          const status = document.querySelector('[role="status"]');
          const btn = document.querySelector('form button[type="submit"]');
          const cs = getComputedStyle(status);
          return {
            statusText: status.textContent.trim().slice(0, 90),
            statusOpacity: cs.opacity,
            statusTransform: cs.transform,
            animationName: cs.animationName,
            btnDisabled: btn?.disabled,
            btnOpacity: btn ? getComputedStyle(btn).opacity : null,
          };
        });
        await rec.snap(page, `${String(i).padStart(2, '0')}-t${t}ms`);
        rec.record(`t=${t}ms`, state);
      }
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Demo form success message fades/rises in; submit enters disabled state.' });
  },

  async soundToggle(browser, key) {
    const rec = makeRecorder('sound-toggle', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await gotoReady(page, '/');
      const toggle = page.locator('.nav-bar .sound-toggle');
      const header = await page.locator('header').boundingBox();
      const clip = clampClip(header, 4, VIEWPORTS[key].viewport.width, VIEWPORTS[key].viewport.height);
      const read = () => toggle.evaluate((el) => {
        const knob = el.querySelector('.sound-knob');
        const wave = el.querySelector('.sound-wave-1');
        const track = el.querySelector('.sound-track');
        return {
          pressed: el.getAttribute('aria-pressed'),
          label: el.getAttribute('aria-label'),
          knobTransform: getComputedStyle(knob).transform,
          knobColor: getComputedStyle(knob).backgroundColor,
          waveOpacity: getComputedStyle(wave).opacity,
          trackBorder: getComputedStyle(track).borderColor,
        };
      });
      await rec.snap(page, '00-before', clip);
      rec.record('before', await read());
      await toggle.click();
      const start = Date.now();
      for (const [i, t] of [0, 110, 300, 480].entries()) {
        await sleep(Math.max(0, t - (Date.now() - start)));
        await rec.snap(page, `${String(i + 1).padStart(2, '0')}-on-t${t}ms`, clip);
        rec.record(`on t=${t}ms`, await read());
      }
      await toggle.click();
      await page.waitForTimeout(420);
      await rec.snap(page, '05-off-again', clip);
      rec.record('offAgain', await read());
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Sound toggle flips aria-pressed, knob slides + turns orange, wave arcs fade in; off again restores.' });
  },

  async homeHero(browser, key) {
    const rec = makeRecorder('home-hero', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await page.addInitScript(() => {
        try { sessionStorage.setItem('pp_curtain', '1'); } catch { /* ignore */ }
        window.__ppNoLenis = true;
      });
      await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('[data-scene="hero"] .hero-in', { timeout: 5000 });
      const start = Date.now();
      const targets = [0, 120, 280, 480, 720, 1020, 1350];
      for (let i = 0; i < targets.length; i++) {
        const t = targets[i];
        await sleep(Math.max(0, t - (Date.now() - start)));
        const state = await page.evaluate(() => {
          const items = [...document.querySelectorAll('[data-scene="hero"] .hero-in')];
          const line = document.querySelector('[data-scene="hero"] .mask-inner');
          return {
            heroIn: items.map((el) => ({ opacity: getComputedStyle(el).opacity, transform: getComputedStyle(el).transform })),
            headlineTransform: line ? getComputedStyle(line).transform : null,
            headlineVisible: !!document.querySelector('[data-scene="hero"] .mask-line.is-revealed'),
          };
        });
        await rec.snap(page, `${String(i).padStart(2, '0')}-t${t}ms`);
        rec.record(`t=${t}ms`, state);
      }
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Hero entrance: chip, headline lines, sub-copy and CTA row stagger in together.' });
  },

  async offlineLightning(browser, key) {
    const rec = makeRecorder('offline-lightning', key);
    await withPage(browser, key, {}, async ({ page, errors }) => {
      await gotoReady(page, '/');
      const setup = await page.evaluate(() => {
        const sec = document.querySelector('[data-scene="posflow"]');
        const canvas = sec.querySelector('canvas');
        const stage = canvas.parentElement.parentElement;
        const r = stage.getBoundingClientRect();
        window.__stageAbs = window.scrollY + r.top;
        window.__stageH = r.height;
        // put ~30% of the stage at the bottom edge, below IO 0.4 threshold
        const y = window.scrollY + r.top - (window.innerHeight - r.height * 0.3);
        window.scrollTo(0, Math.max(0, y));
        return { stageH: Math.round(r.height), preY: Math.round(Math.max(0, y)) };
      });
      await page.waitForTimeout(450);
      const idleText = await page.evaluate(() => document.querySelector('[data-scene="posflow"]').innerText);
      await rec.snap(page, '00-idle');
      rec.record('idle', { ...setup, hasOfflineToast: idleText.includes('No internet'), hasSyncedToast: idleText.includes('Back online') });
      // now bring the stage into view to trigger the one-shot
      await page.evaluate(() => {
        const canvas = document.querySelector('[data-scene="posflow"] canvas');
        const stage = canvas.parentElement.parentElement;
        const r = stage.getBoundingClientRect();
        const y = window.scrollY + r.top - (r.height < window.innerHeight ? (window.innerHeight - r.height) / 2 : 80);
        window.scrollTo(0, Math.max(0, y));
      });
      await page.waitForFunction(() => document.querySelector('[data-scene="posflow"]')?.innerText.includes('No internet. Billing continues.'), null, { timeout: 2500 }).catch(() => {});
      const start = Date.now();
      const targets = [0, 90, 220, 420, 760, 1300, 2300, 3100];
      for (let i = 0; i < targets.length; i++) {
        const t = targets[i];
        await sleep(Math.max(0, t - (Date.now() - start)));
        const state = await page.evaluate(() => {
          const sec = document.querySelector('[data-scene="posflow"]');
          const canvas = sec.querySelector('canvas');
          const wrap = canvas.parentElement;
          const stage = wrap.parentElement;
          let litPixels = 0;
          try {
            const ctx = canvas.getContext('2d');
            const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
            const step = 16;
            for (let p = 3; p < data.length; p += 4 * step) if (data[p] > 8) litPixels++;
          } catch { /* ignore */ }
          const dim = stage.querySelector('.bg-\\[\\#0A0A0B\\]');
          const txt = sec.innerText;
          return {
            lightningDisplay: wrap.style.display,
            litPixels,
            dimOpacity: dim ? getComputedStyle(dim).opacity : null,
            offline: txt.includes('No internet. Billing continues.'),
            synced: txt.includes('Back online. Everything synced.'),
            syncLabel: [...stage.querySelectorAll('span')].find((s) => /Waiting|Synced|Ready/.test(s.textContent))?.textContent?.trim(),
            progressWidth: stage.querySelector('.bg-penny[style*="width"]')?.style.width || null,
          };
        });
        await rec.snap(page, `${String(i).padStart(2, '0')}-t${t}ms`);
        rec.record(`t=${t}ms`, state);
      }
      rec.record('errorsDuringRun', errors.slice());
    });
    return rec.finish({ note: 'Offline story: room dims, canvas bolt strikes (litPixels > 0), offline toast + local KOT, then sync restores.' });
  },
};

const browser = await chromium.launch();
const rows = Object.keys(SCENES);
for (const row of rows) {
  for (const key of ['desktop', 'mobile']) {
    process.stdout.write(`${row} [${key}] ... `);
    try {
      const res = await SCENES[row](browser, key);
      RESULTS[key][row] = res;
      console.log(`${res.frames.length} frames`);
    } catch (err) {
      console.log(`ERROR ${err.message}`);
      RESULTS[key][row] = { frames: [], metrics: [], errors: [`script: ${err.message}`] };
    }
  }
}
await browser.close();

fs.writeFileSync(path.join(OUT, 'animations.json'), JSON.stringify(RESULTS, null, 2));
console.log('wrote', path.join(OUT, 'animations.json'));
