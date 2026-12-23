import { test, expect } from '@playwright/test';

const track = (page) => {
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(`console: ${msg.text()}`); });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  return errors;
};

const skipCurtain = (page) => page.addInitScript(() => {
  try { sessionStorage.setItem('pp_curtain', '1'); } catch { /* ignore */ }
  window.__ppNoLenis = true;
});

test('desktop top bar: balanced 64px, no Solutions / Book a demo, links + sound + burger hidden', async ({ page }) => {
  const errors = track(page);
  await skipCurtain(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.waitForTimeout(300);

  const bar = await page.evaluate(() => {
    const nav = document.querySelector('.nav-bar');
    const r = nav.getBoundingClientRect();
    const visible = (el) => {
      const cs = getComputedStyle(el);
      const b = el.getBoundingClientRect();
      return cs.display !== 'none' && cs.visibility !== 'hidden' && b.width > 0 && b.height > 0;
    };
    const primary = document.querySelector('header nav[aria-label="Primary"]');
    const labels = [...primary.querySelectorAll('button, a')].map((el) => el.textContent.replace(/[^\w\s]/g, '').trim());
    const headerText = document.querySelector('.nav-bar').innerText;
    const burger = document.querySelector('header button[aria-controls="mobile-nav"]');
    return {
      height: r.height,
      width: r.width,
      center: r.left + r.width / 2,
      clientWidth: document.body.clientWidth,
      labels,
      headerText,
      burgerVisible: visible(burger),
      logoVisible: visible(document.querySelector('.nav-bar a[aria-label="Penny Perks home"]')),
      soundVisible: visible(document.querySelector('.nav-bar .sound-toggle')),
      soundLabel: document.querySelector('.nav-bar .sound-toggle')?.getAttribute('aria-label'),
    };
  });

  expect(bar.height).toBeCloseTo(64, 0);
  expect(bar.logoVisible).toBe(true);
  expect(bar.soundVisible).toBe(true);
  expect(bar.soundLabel).toBe('Turn sound on');
  expect(bar.burgerVisible).toBe(false);
  expect(bar.labels).toEqual(['Products', 'Services', 'Customers', 'Company']);
  expect(bar.labels).not.toContain('Solutions');
  expect(bar.headerText).not.toContain('Book a demo');
  expect(bar.headerText).not.toContain('Solutions');
  expect(Math.abs(bar.center - bar.clientWidth / 2)).toBeLessThanOrEqual(1);

  // Products mega-menu keeps Solutions pages reachable.
  await page.getByRole('button', { name: 'Products' }).click();
  const panel = page.locator('#mega-products');
  await expect(panel).toHaveClass(/open/);
  const megaHrefs = await panel.locator('a').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
  expect(megaHrefs).toEqual(expect.arrayContaining(['/solutions/restaurants', '/solutions/education', '/solutions']));
  await page.getByRole('button', { name: 'Products' }).click();

  // Footer still exposes all solutions pages.
  const footerHrefs = await page.locator('footer a').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
  expect(footerHrefs).toEqual(expect.arrayContaining(['/solutions', '/solutions/restaurants', '/solutions/education']));

  expect(errors).toEqual([]);
});

test('mobile top bar + full-screen menu: 56px, 48px targets, focus trap, Escape, route close, no Solutions item', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const page = await context.newPage();
  const errors = track(page);
  await skipCurtain(page);
  await page.goto('/');
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.waitForTimeout(300);

  expect(await page.locator('html').evaluate((el) => el.classList.contains('lite'))).toBe(true);
  const h = await page.locator('.nav-bar').evaluate((el) => el.getBoundingClientRect().height);
  expect(h).toBeCloseTo(56, 0);
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible();
  await expect(page.locator('.sound-toggle')).toBeVisible();

  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.locator('#mobile-nav')).toHaveClass(/open/);
  await page.waitForTimeout(500);

  const menu = await page.evaluate(() => {
    const nav = document.querySelector('#mobile-nav');
    const r = nav.getBoundingClientRect();
    const top = [...nav.querySelectorAll('nav > *')].map((el) => el.textContent.trim().replace(/\s+/g, ' '));
    const btns = [...nav.querySelectorAll('.btn-row .btn')].map((el) => {
      const b = el.getBoundingClientRect();
      return { text: el.textContent.trim(), w: b.width, h: b.height };
    });
    return {
      w: Math.round(r.width),
      h: Math.round(r.height),
      vw: window.innerWidth,
      vh: window.innerHeight,
      top,
      btns,
      mainInert: document.querySelector('main').hasAttribute('inert'),
      footerInert: document.querySelector('footer').hasAttribute('inert'),
      active: document.activeElement?.textContent?.trim().slice(0, 30),
    };
  });
  expect(menu.w).toBeGreaterThanOrEqual(380);
  expect(menu.h).toBeGreaterThanOrEqual(800);
  expect(menu.top.join(' | ')).not.toContain('Solutions');
  expect(menu.top[0]).toContain('Products');
  expect(menu.top.join(' | ')).toContain('Services');
  expect(menu.top.join(' | ')).toContain('Customers');
  expect(menu.top.join(' | ')).toContain('Company');
  expect(menu.btns.map((b) => b.text)).toEqual(['Book a demo →', 'Contact →']);
  expect(menu.btns.every((b) => Math.abs(b.h - 48) <= 1)).toBe(true);
  expect(Math.abs(menu.btns[0].w - menu.btns[1].w)).toBeLessThanOrEqual(1);
  expect(menu.btns.every((b) => b.w <= 360 && b.w >= 300)).toBe(true);
  expect(menu.mainInert).toBe(true);
  expect(menu.footerInert).toBe(true);
  expect(menu.active).toMatch(/Products/);

  // Products accordion reveals solution links without a top-level Solutions item.
  await page.locator('#mobile-nav nav button').first().click();
  await expect(page.locator('#mobile-products')).toBeVisible();
  const accHrefs = await page.locator('#mobile-products a').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
  expect(accHrefs).toEqual(expect.arrayContaining(['/solutions/restaurants', '/solutions/education', '/solutions']));
  await page.locator('#mobile-nav nav button').first().click();

  // Focus trap wraps last -> burger -> last.
  const lastMenuLink = page.locator('#mobile-nav .btn-row a').last();
  await lastMenuLink.focus();
  await page.keyboard.press('Tab');
  expect(await page.evaluate(() => document.activeElement?.getAttribute('aria-label'))).toBe('Close menu');
  await page.keyboard.press('Shift+Tab');
  expect(await page.evaluate(() => document.activeElement?.textContent?.trim())).toBe('Contact →');

  // Escape closes and restores focus to burger after the close commits.
  await page.keyboard.press('Escape');
  await expect(page.locator('#mobile-nav')).not.toHaveClass(/open/);
  await expect(page.locator('#mobile-nav')).toHaveAttribute('aria-hidden', 'true');
  await page.waitForFunction(() => document.activeElement?.getAttribute('aria-label') === 'Open menu', null, { timeout: 1500 }).catch(() => {});
  expect(await page.evaluate(() => document.activeElement?.getAttribute('aria-label'))).toBe('Open menu');
  expect(await page.evaluate(() => document.querySelector('main').hasAttribute('inert'))).toBe(false);

  // Opening and navigating from the overlay closes it automatically.
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.waitForTimeout(450);
  await page.locator('#mobile-nav a[href="/services"]').click();
  await page.waitForURL('**/services');
  await expect(page.locator('#mobile-nav')).not.toHaveClass(/open/);
  await expect(page.locator('#mobile-nav')).toHaveAttribute('aria-hidden', 'true');

  expect(errors).toEqual([]);
  await context.close();
});

test('buttons: md metrics, equal widths in pairs, hover/press/focus, gradient + mask + transition vars', async ({ page }) => {
  const errors = track(page);
  await skipCurtain(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.waitForTimeout(300);

  const metrics = await page.evaluate(() => {
    const rows = [...document.querySelectorAll('main .btn-row')].map((row) => ({
      scene: row.closest('[data-scene]')?.getAttribute('data-scene'),
      btns: [...row.querySelectorAll('.btn')].map((el) => {
        const r = el.getBoundingClientRect();
        return { text: el.textContent.trim(), w: Math.round(r.width * 10) / 10, h: r.height };
      }),
    }));
    const primary = document.querySelector('.btn-primary');
    const secondary = document.querySelector('.btn-secondary');
    const csP = getComputedStyle(primary);
    const csS = getComputedStyle(secondary);
    const beforeS = getComputedStyle(secondary, '::before');
    const md = [...document.querySelectorAll('.btn-md')].map((el) => {
      const c = getComputedStyle(el);
      return {
        h: c.height, minW: c.minWidth, radius: c.borderRadius, fs: c.fontSize, fw: c.fontWeight,
        padL: c.paddingLeft, padR: c.paddingRight,
      };
    });
    return {
      rows,
      primary: {
        bg: csP.backgroundImage, size: csP.backgroundSize, pos: csP.backgroundPosition,
        prop: csP.transitionProperty, dur: csP.transitionDuration,
        color: csP.color,
        afterBg: getComputedStyle(primary, '::after').backgroundImage,
      },
      secondary: {
        bg: csS.backgroundImage, size: csS.backgroundSize,
        borderBg: beforeS.backgroundImage, mask: beforeS.webkitMaskImage || beforeS.maskImage,
        maskComposite: beforeS.webkitMaskComposite || beforeS.maskComposite,
      },
      md,
    };
  });

  expect(metrics.md.length).toBeGreaterThan(8);
  metrics.md.forEach((b) => {
    expect(b.h).toBe('48px');
    expect(b.minW).toBe('176px');
    expect(b.radius).toBe('999px');
    expect(b.fs).toBe('15px');
    expect(b.fw).toBe('600');
    expect(b.padL).toBe('28px');
    expect(b.padR).toBe('28px');
  });
  const heroRow = metrics.rows.find((r) => r.scene === 'hero');
  expect(heroRow.btns).toHaveLength(2);
  expect(Math.abs(heroRow.btns[0].w - heroRow.btns[1].w)).toBeLessThanOrEqual(0.5);
  expect(Math.abs(heroRow.btns[0].h - heroRow.btns[1].h)).toBeLessThanOrEqual(0.5);
  const platformPair = metrics.rows.find((r) => r.scene === 'platform' && r.btns.length === 2);
  expect(Math.abs(platformPair.btns[0].w - platformPair.btns[1].w)).toBeLessThanOrEqual(0.5);
  const contactRow = metrics.rows.find((r) => r.scene === 'contact');
  expect(contactRow.btns).toHaveLength(3);
  expect(Math.abs(contactRow.btns[0].w - contactRow.btns[2].w)).toBeLessThanOrEqual(0.5);

  expect(metrics.primary.bg).toContain('rgb(255, 106, 26)');
  expect(metrics.primary.bg).toContain('rgb(255, 178, 122)');
  expect(metrics.primary.bg).toContain('135deg');
  expect(metrics.primary.size).toBe('200% 100%');
  expect(metrics.primary.pos).toMatch(/^(0px|0%) 50%$/);
  expect(metrics.primary.prop).toContain('transform');
  expect(metrics.primary.prop).toContain('box-shadow');
  expect(metrics.primary.prop).toContain('background-position');
  expect(metrics.primary.dur).toContain('0.35s');
  expect(metrics.primary.dur).toContain('0.5s');
  expect(metrics.primary.afterBg).toContain('linear-gradient');
  expect(metrics.secondary.borderBg).toContain('linear-gradient');
  expect(metrics.secondary.mask).toContain('linear-gradient');

  await page.waitForTimeout(1800);
  const primary = page.locator('[data-scene="hero"] .btn-primary').first();
  const secondary = page.locator('[data-scene="hero"] .btn-secondary').first();
  await primary.hover();
  await secondary.hover();
  await primary.hover();
  await page.waitForTimeout(850);
  const hover = await primary.evaluate((el) => {
    const cs = getComputedStyle(el);
    return {
      transform: cs.transform,
      pos: cs.backgroundPosition,
      shadow: cs.boxShadow,
      arrow: getComputedStyle(el.querySelector('.arrow')).transform,
      after: getComputedStyle(el, '::after').transform,
    };
  });
  expect(hover.transform).toContain('1, 0, 0, 1, 0, -2');
  expect(hover.pos).toBe('100% 50%');
  expect(hover.shadow).toContain('rgba(255, 106, 26');
  expect(hover.arrow).toContain('1, 0, 0, 1, 4, 0');
  expect(hover.after).not.toBe('none');

  // Press scales to 0.97.
  const box = await primary.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(260);
  const active = await primary.evaluate((el) => getComputedStyle(el).transform);
  expect(active).toContain('0.97, 0, 0, 0.97');
  // Move off the link before releasing so the press does not navigate.
  await page.mouse.move(24, 120);
  await page.waitForTimeout(80);
  await page.mouse.up();
  await page.waitForTimeout(450);

  // Secondary hover also lifts and shifts its gradient fill.
  await secondary.hover();
  await page.waitForTimeout(850);
  const secHover = await secondary.evaluate((el) => ({
    transform: getComputedStyle(el).transform,
    pos: getComputedStyle(el).backgroundPosition,
  }));
  expect(secHover.transform).toContain('1, 0, 0, 1, 0, -2');
  expect(secHover.pos).toBe('100% 50%');

  // Keyboard focus ring: 2px offset, 2px solid glow (focus via keyboard traversal).
  await page.mouse.move(0, 0);
  await primary.focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  const focusInfo = await primary.evaluate((el) => {
    const cs = getComputedStyle(el);
    return {
      active: document.activeElement === el,
      outline: cs.outlineStyle,
      width: cs.outlineWidth,
      offset: cs.outlineOffset,
    };
  });
  expect(focusInfo.active).toBe(true);
  expect(focusInfo.outline).toBe('solid');
  expect(focusInfo.width).toBe('2px');
  expect(focusInfo.offset).toBe('2px');

  expect(errors).toEqual([]);
});

test('mobile buttons + forms: full-width stacked equal buttons (max 360), touch press, sticky submit', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const page = await context.newPage();
  const errors = track(page);
  await skipCurtain(page);
  await page.goto('/');
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.waitForTimeout(300);

  const hero = await page.evaluate(() => {
    const row = document.querySelector('[data-scene="hero"] .btn-row');
    const btns = [...row.querySelectorAll('.btn')];
    return {
      dir: getComputedStyle(row).flexDirection,
      btns: btns.map((b) => { const r = b.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }),
    };
  });
  expect(hero.dir).toBe('column');
  expect(hero.btns).toHaveLength(2);
  expect(hero.btns[1].y).toBeGreaterThan(hero.btns[0].y + 40);
  expect(Math.abs(hero.btns[0].w - hero.btns[1].w)).toBeLessThanOrEqual(1);
  expect(hero.btns.every((b) => Math.abs(b.h - 48) <= 0.5 && b.w > 300 && b.w <= 361)).toBe(true);

  await page.waitForTimeout(1700);
  const primary = page.locator('[data-scene="hero"] .btn-primary').first();
  const box = await primary.boundingBox();
  // Mobile emulation has (hover: none): pressing must give the active state, never sticky hover.
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(240);
  const pressed = await primary.evaluate((el) => ({
    tf: getComputedStyle(el).transform,
    bg: getComputedStyle(el).backgroundPosition,
    hover: matchMedia('(hover: hover)').matches,
  }));
  await page.mouse.move(16, 820);
  await page.waitForTimeout(120);
  await page.mouse.up();
  await page.waitForTimeout(600);
  const released = await primary.evaluate((el) => ({ tf: getComputedStyle(el).transform, path: location.pathname }));
  expect(pressed.hover).toBe(false);
  expect(pressed.tf).toContain('0.97, 0, 0, 0.97');
  expect(pressed.bg).toBe('100% 50%');
  expect(released.tf).toBe('none');
  expect(released.path).toBe('/');

  await page.goto('/contact');
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  const sticky = await page.evaluate(() => {
    const wrap = document.querySelector('.form-actions-sticky');
    const btn = wrap.querySelector('.btn');
    const cs = getComputedStyle(wrap);
    const r = btn.getBoundingClientRect();
    return { pos: cs.position, bottom: cs.bottom, w: r.width, h: r.height };
  });
  expect(sticky.pos).toBe('sticky');
  expect(sticky.h).toBe(48);
  expect(sticky.w).toBeGreaterThan(300);
  expect(sticky.w).toBeLessThanOrEqual(360);
  expect(sticky.bottom).toMatch(/px$/);

  expect(errors).toEqual([]);
  await context.close();
});

test('desktop custom cursor: dot + damped ring, View / Drag / Next / button disc, text-input restore, leave hide', async ({ page }) => {
  const errors = track(page);
  await skipCurtain(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.waitForTimeout(300);

  const initial = await page.evaluate(() => ({
    fine: matchMedia('(hover: hover) and (pointer: fine)').matches,
    active: document.body.classList.contains('cursor-active'),
  }));
  expect(initial.fine).toBe(true);
  expect(initial.active).toBe(false);

  await page.mouse.move(240, 220);
  await page.waitForTimeout(120);
  const first = await page.evaluate(() => {
    const dot = getComputedStyle(document.querySelector('.cursor-dot')).transform;
    const ring = getComputedStyle(document.querySelector('.cursor-ring')).transform;
    return {
      active: document.body.classList.contains('cursor-active'),
      visible: document.querySelector('.cursor-layer').classList.contains('is-visible'),
      dot, ring,
      bodyCursor: getComputedStyle(document.body).cursor,
      innerW: document.querySelector('.cursor-ring-inner').getBoundingClientRect().width,
    };
  });
  expect(first.active).toBe(true);
  expect(first.visible).toBe(true);
  expect(first.dot).toContain('240');
  expect(first.ring).toContain('240');
  expect(first.bodyCursor).toBe('none');
  expect(first.innerW).toBeCloseTo(36, 0);

  // Damped lag when the pointer jumps.
  await page.mouse.move(1000, 650);
  const lag = await page.evaluate(() => {
    const parse = (t) => t.match(/matrix\([^,]+,[^,]+,[^,]+,[^,]+,\s*([^,]+),\s*([^)]+)/);
    const ring = parse(getComputedStyle(document.querySelector('.cursor-ring')).transform);
    const dot = parse(getComputedStyle(document.querySelector('.cursor-dot')).transform);
    return { ringX: parseFloat(ring[1]), dotX: parseFloat(dot[1]) };
  });
  expect(lag.dotX).toBeCloseTo(1000, 1);
  expect(lag.ringX).toBeLessThan(lag.dotX - 50);
  await page.waitForTimeout(600);
  const settled = await page.evaluate(() => {
    const t = getComputedStyle(document.querySelector('.cursor-ring')).transform;
    const m = t.match(/matrix\([^,]+,[^,]+,[^,]+,[^,]+,\s*([^,]+),\s*([^)]+)/);
    return { x: parseFloat(m[1]), y: parseFloat(m[2]) };
  });
  expect(settled.x).toBeGreaterThan(995);
  expect(settled.y).toBeGreaterThan(645);

  // Link -> View label + 64px ring.
  const logo = await page.locator('.nav-bar a[aria-label="Penny Perks home"]').boundingBox();
  await page.mouse.move(logo.x + 20, logo.y + 20);
  await page.waitForTimeout(380);
  const view = await page.evaluate(() => ({
    label: document.querySelector('.cursor-label').textContent,
    active: document.querySelector('.cursor-ring').classList.contains('is-active'),
    button: document.querySelector('.cursor-ring').classList.contains('is-button'),
    innerW: document.querySelector('.cursor-ring-inner').getBoundingClientRect().width,
  }));
  expect(view.label).toBe('View');
  expect(view.active).toBe(true);
  expect(view.button).toBe(false);
  expect(view.innerW).toBeCloseTo(64, 0);

  // Button -> orange gradient disc + label.
  const primary = await page.locator('[data-scene="hero"] .btn-primary').first().boundingBox();
  await page.mouse.move(primary.x + primary.width / 2, primary.y + primary.height / 2);
  await page.waitForTimeout(380);
  const btn = await page.evaluate(() => ({
    button: document.querySelector('.cursor-ring').classList.contains('is-button'),
    innerBg: getComputedStyle(document.querySelector('.cursor-ring-inner')).backgroundImage,
    innerBlend: getComputedStyle(document.querySelector('.cursor-ring-inner')).mixBlendMode,
  }));
  expect(btn.button).toBe(true);
  expect(btn.innerBg).toContain('rgb(255, 106, 26)');
  expect(btn.innerBg).toContain('rgb(255, 178, 122)');

  // Drag + Next on the work slider.
  await page.locator('[data-scene="work"]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const sliderTrack = await page.locator('[data-scene="work"] .snap-track').boundingBox();
  await page.mouse.move(sliderTrack.x + 180, Math.min(600, sliderTrack.y + 120));
  await page.waitForTimeout(380);
  const drag = await page.evaluate(() => ({
    label: document.querySelector('.cursor-label').textContent,
    active: document.querySelector('.cursor-ring').classList.contains('is-active'),
    button: document.querySelector('.cursor-ring').classList.contains('is-button'),
  }));
  expect(drag.label).toBe('Drag');
  expect(drag.active).toBe(true);
  expect(drag.button).toBe(false);
  const nextBtn = await page.locator('[data-scene="work"] button[aria-label="Next project"]').boundingBox();
  await page.mouse.move(nextBtn.x + nextBtn.width / 2, nextBtn.y + nextBtn.height / 2);
  await page.waitForTimeout(380);
  const next = await page.evaluate(() => ({
    label: document.querySelector('.cursor-label').textContent,
    button: document.querySelector('.cursor-ring').classList.contains('is-button'),
  }));
  expect(next.label).toBe('Next');
  expect(next.button).toBe(true);

  // Press shrinks ring.
  await page.mouse.down();
  await page.waitForTimeout(330);
  const pressedW = await page.evaluate(() => document.querySelector('.cursor-ring-inner').getBoundingClientRect().width);
  await page.mouse.up();
  expect(pressedW).toBeLessThan(58);

  // Text field restores native cursor and hides custom layer.
  await page.goto('/contact');
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.locator('#name-Contact\\ page').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const input = await page.locator('#name-Contact\\ page').boundingBox();
  await page.mouse.move(input.x + 60, input.y + 20);
  await page.waitForTimeout(160);
  const textState = await page.evaluate(() => ({
    active: document.body.classList.contains('cursor-active'),
    hidden: document.querySelector('.cursor-layer').classList.contains('is-hidden'),
    inputCursor: getComputedStyle(document.querySelector('#name-Contact\\ page')).cursor,
    bodyCursor: getComputedStyle(document.body).cursor,
  }));
  expect(textState.active).toBe(false);
  expect(textState.hidden).toBe(true);
  expect(textState.inputCursor).toBe('text');
  expect(textState.bodyCursor).not.toBe('none');

  // Leaving the document hides it.
  await page.evaluate(() => document.dispatchEvent(new PointerEvent('pointerleave')));
  const left = await page.evaluate(() => ({
    active: document.body.classList.contains('cursor-active'),
    visible: document.querySelector('.cursor-layer').classList.contains('is-visible'),
  }));
  expect(left.active).toBe(false);
  expect(left.visible).toBe(false);

  expect(errors).toEqual([]);
});

test('touch / lite: cursor disabled and never hides native pointer; Lightning DPR capped at 1.5', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const page = await context.newPage();
  const errors = track(page);
  await skipCurtain(page);
  await page.goto('/');
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.waitForTimeout(300);

  const state = await page.evaluate(() => ({
    lite: document.documentElement.classList.contains('lite'),
    coarse: matchMedia('(pointer: coarse)').matches,
    cursorDisplay: getComputedStyle(document.querySelector('.cursor-layer')).display,
    active: document.body.classList.contains('cursor-active'),
    bodyCursor: getComputedStyle(document.body).cursor,
  }));
  expect(state.lite).toBe(true);
  expect(state.coarse).toBe(true);
  expect(state.cursorDisplay).toBe('none');
  expect(state.active).toBe(false);
  expect(state.bodyCursor).toBe('auto');

  await page.touchscreen.tap(180, 260);
  await page.waitForTimeout(150);
  expect(await page.evaluate(() => document.body.classList.contains('cursor-active'))).toBe(false);

  // Force the Lightning canvas to mount and verify lite DPR cap.
  await page.locator('[data-scene="posflow"]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const canvas = await page.evaluate(() => {
    const c = document.querySelector('[data-scene="posflow"] canvas');
    if (!c) return null;
    return {
      ratio: c.width / parseFloat(c.style.width),
      cssW: parseFloat(c.style.width),
      dpr: window.devicePixelRatio,
    };
  });
  expect(canvas).not.toBeNull();
  expect(canvas.dpr).toBe(2);
  expect(canvas.ratio).toBeLessThanOrEqual(1.51);
  expect(canvas.ratio).toBeGreaterThan(1.3);

  expect(errors).toEqual([]);
  await context.close();
});

test('sound toggle flips state, knob, waves; form success + disabled submit', async ({ page }) => {
  const errors = track(page);
  await skipCurtain(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.waitForTimeout(250);

  const toggle = page.locator('.nav-bar .sound-toggle');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(toggle).toHaveAttribute('aria-label', 'Turn sound on');
  const knobOff = await page.locator('.sound-knob').evaluate((el) => getComputedStyle(el).transform);
  await toggle.click();
  await page.waitForTimeout(420);
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(toggle).toHaveAttribute('aria-label', 'Turn sound off');
  const on = await page.evaluate(() => ({
    knob: getComputedStyle(document.querySelector('.sound-knob')).transform,
    wave: getComputedStyle(document.querySelector('.sound-wave-1')).opacity,
    color: getComputedStyle(document.querySelector('.sound-toggle')).color,
  }));
  expect(on.knob).not.toBe(knobOff);
  expect(on.knob).toContain('10');
  expect(on.wave).toBe('1');
  await toggle.click();
  await page.waitForTimeout(420);
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');

  // Demo form: client validation then success state + disabled button + entrance animation.
  await page.route('https://api.web3forms.com/submit', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' })
  );
  await page.goto('/contact');
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.locator('#name-Contact\\ page').fill('Asha');
  await page.locator('#business-Contact\\ page').fill('Kaveri Cafe');
  await page.locator('#phone-Contact\\ page').fill('+91 90000 00000');
  await page.locator('#city-Contact\\ page').fill('Coimbatore');
  await page.locator('#message-Contact\\ page').fill('We run two outlets in Coimbatore.');
  await page.waitForTimeout(2100);
  const submit = page.locator('form button[type="submit"]').first();
  await submit.click();
  await page.waitForSelector('[role="status"]', { timeout: 5000 });
  await page.waitForTimeout(320);
  const success = await page.evaluate(() => {
    const status = document.querySelector('[role="status"]');
    const btn = document.querySelector('form button[type="submit"]');
    if (!status || !btn) return null;
    const cs = getComputedStyle(status);
    const bcs = getComputedStyle(btn);
    return {
      text: status.textContent.trim(),
      cls: status.className,
      opacity: parseFloat(cs.opacity),
      btnDisabled: btn.disabled,
      btnOpacity: parseFloat(bcs.opacity),
      btnPointer: bcs.pointerEvents,
      animation: cs.animationName,
    };
  });
  expect(success).not.toBeNull();
  expect(success.text).toContain("Thanks. We've received your message and will get back to you.");
  expect(success.cls).toContain('form-success');
  expect(success.animation).toBe('success-in');
  expect(success.btnDisabled).toBe(true);
  expect(success.btnOpacity).toBeCloseTo(0.45, 1);
  expect(success.btnPointer).toBe('none');
  await page.waitForTimeout(700);
  const finalOpacity = await page.locator('[role="status"]').evaluate((el) => parseFloat(getComputedStyle(el).opacity));
  expect(finalOpacity).toBeGreaterThan(0.95);

  expect(errors).toEqual([]);
});

test('reduced motion: no curtain/cursor/marquee/sweep/lift, content visible', async ({ page }) => {
  const errors = track(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await page.waitForTimeout(400);

  const state = await page.evaluate(() => {
    const reveal = document.querySelector('.reveal');
    const line = document.querySelector('.mask-line > .mask-inner');
    const marquee = document.querySelector('.marquee-track');
    const cursor = document.querySelector('.cursor-layer');
    const primary = document.querySelector('.btn-primary');
    return {
      curtain: !!document.querySelector('.curtain'),
      wedge: !!document.querySelector('.route-wedge'),
      cursorDisplay: getComputedStyle(cursor).display,
      revealOpacity: getComputedStyle(reveal).opacity,
      revealTransform: getComputedStyle(reveal).transform,
      lineTransform: getComputedStyle(line).transform,
      marqueeAnim: getComputedStyle(marquee).animationName,
      sweepDisplay: getComputedStyle(primary, '::after').display,
      bodyCursor: getComputedStyle(document.body).cursor,
    };
  });
  expect(state.curtain).toBe(false);
  expect(state.wedge).toBe(false);
  expect(state.cursorDisplay).toBe('none');
  expect(state.revealOpacity).toBe('1');
  expect(state.revealTransform).toBe('none');
  expect(state.lineTransform).toBe('none');
  expect(state.marqueeAnim).toBe('none');
  expect(state.sweepDisplay).toBe('none');

  await page.locator('[data-scene="hero"] .btn-primary').first().hover();
  await page.waitForTimeout(120);
  const hover = await page.locator('[data-scene="hero"] .btn-primary').first().evaluate((el) => getComputedStyle(el).transform);
  expect(hover).toBe('none');

  expect(errors).toEqual([]);
});
