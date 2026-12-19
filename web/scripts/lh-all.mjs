import fs from 'node:fs';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

const BASE = process.env.BASE_URL || 'http://localhost:3100';
const ROUTES = [
  '/',
  '/products',
  '/products/pos',
  '/products/lms',
  '/solutions',
  '/solutions/restaurants',
  '/solutions/education',
  '/services',
  '/customers',
  '/about',
  '/team',
  '/careers',
  '/contact',
  '/privacy',
  '/terms',
  '/refunds',
  '/technology',
  '/news',
  '/blog',
  '/trust',
];
const OUT = process.env.OUT_FILE || 'lighthouse-before.json';

const chrome = await chromeLauncher.launch({
  chromePath: process.env.CHROME_PATH || undefined,
  chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'],
});

const results = [];
for (const route of ROUTES) {
  process.stdout.write(`LH ${route} ... `);
  try {
    const run = await lighthouse(`${BASE}${route}`, {
      port: chrome.port,
      output: 'json',
      logLevel: 'error',
      onlyCategories: ['performance'],
      formFactor: 'mobile',
      screenEmulation: { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false },
      throttling: { rttMs: 150, throughputKbps: 1638.4, requestLatencyMs: 562.5, downloadThroughputKbps: 1474.56, uploadThroughputKbps: 675, cpuSlowdownMultiplier: 4 },
    });
    const a = run.lhr.audits;
    const row = {
      route,
      perf: Math.round(run.lhr.categories.performance.score * 100),
      lcp: a['largest-contentful-paint'].numericValue,
      tbt: a['total-blocking-time'].numericValue,
      cls: a['cumulative-layout-shift'].numericValue,
      fcp: a['first-contentful-paint'].numericValue,
      tti: a['interactive']?.numericValue ?? null,
      jsBytes: a['total-byte-weight']?.numericValue ?? null,
    };
    results.push(row);
    console.log(`perf ${row.perf} · LCP ${(row.lcp / 1000).toFixed(2)}s · TBT ${Math.round(row.tbt)}ms · CLS ${row.cls.toFixed(3)}`);
  } catch (e) {
    console.log('ERROR', e.message);
  }
  fs.writeFileSync(OUT, JSON.stringify(results, null, 2));
}

await chrome.kill();
console.log(`\nSaved ${results.length} results to ${OUT}`);
