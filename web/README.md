# Penny Perks — Marketing Website (`web/`)

Next.js (App Router) marketing site for [pennyperks.in](https://pennyperks.in), built in a cinematic scroll-story style inspired by doomscalise.com, with Penny Perks content.

This folder is intentionally separate from the existing `client/` (Vite) and `server/` apps.

## Stack

- Next.js 14 (App Router) + React 18
- Tailwind CSS
- Three.js (hero black-hole / approach / white-hole scenes)
- GSAP + ScrollTrigger (scroll-scrubbed scenes, pinning, reveals)
- Lenis (smooth scroll)
- Web Audio API (procedural thunder for lightning; no audio files)

## Run locally

```bash
cd web
npm install
npm run dev
# http://localhost:3000
```

## Build / lint

```bash
npm run lint
npm run build
npm run start
```

## Visual / overlap tests (Playwright)

Two suites run against the dev server:

- `tests/overlap.spec.js` — every homepage scene at 360, 390, 768, 1024, 1280, 1440, 1920
  and a landscape phone (844×390); fails if any two visible text elements overlap.
- `tests/mobile.spec.js` — every page at 360, 390, 768, 1280; fails on horizontal overflow,
  text overlaps, text under 14px, or tap targets under 44px.

```bash
npx playwright install chromium   # once
npm run test:visual
# screenshots → web/screenshots/ and web/screenshots/mobile/
```

The tests set `window.__ppNoLenis` so native scrolling positions scenes
deterministically; smooth scrolling is a production-only nicety.

## Environment

Copy `.env.example` to `.env.local` if needed.

- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` — optional. When set (e.g. `pennyperks.in`), loads Plausible analytics.

## Deploy (Vercel) + Hostinger DNS

1. Push the repo to GitHub.
2. In Vercel, **Add New Project** and import the repo.
3. Set **Root Directory** to `web`.
4. Framework preset: Next.js (auto-detected). Build command: `npm run build`. Output: default.
5. Add env var `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=pennyperks.in` (optional).
6. Deploy and confirm the Vercel preview URL works.

### Point `pennyperks.in` to Vercel (Hostinger DNS)

In Hostinger DNS for `pennyperks.in`:

- **A record**: `@` → `76.76.21.21` (Vercel)
- **CNAME record**: `www` → `cname.vercel-dns.com`

Then add `pennyperks.in` and `www.pennyperks.in` as domains in the Vercel project.

**Important:** Leave existing **MX records unchanged** (email for `help@`, `hr@`, `ceo@`, `chair@`, `sales@`, `support@`, `hello@` must keep working). Only change A/CNAME for web hosting.

## Content / placeholders

Content is sourced from the Penny Perks Website Content Guide (Dec 2026). See `lib/content.js`.

- Items marked `[confirm]` in the guide are shown as visible chips and kept as-is.
- Missing assets/copy are shown as dashed placeholder chips and listed in the handoff checklist.
- No customers, numbers, awards, prices, dates, or testimonials were invented.

## Notes

- Heavy motion (Three.js/GSAP/Lenis/cursor) is disabled when `prefers-reduced-motion` is enabled.
- Three.js scenes pause when off-screen and cap pixel ratio at 2.
- Legal pages include a "review before launch" note and should be reviewed by a qualified professional.

## Motion & effects (summary)

- One shared WebGL renderer (`components/three/EngineProvider.jsx`) drawing every scene
  with scissored viewports; adaptive pixel ratio and a lite mode for low-end phones.
- Post FX per view (`components/three/fx.js`): UnrealBloom, screen-space gravitational
  lensing, chromatic aberration, vignette, film grain, ACES tone mapping, sRGB output.
- Frame-rate independent damping (`lib/math.js`), scroll-velocity skew/blur, star streaks,
  Doppler-brightened accretion disc.
- Procedural seeded lightning (`lib/lightning.js`) at the hero, the offline moment and the
  white-hole burst, with screen flash and optional Web Audio thunder.
- Logo sampled from the PNG alpha (`lib/logo.js`) for the preloader, observer cubes, offline
  flicker and white-hole core.
- Custom cursor + colour-reveal lens + fading light trail, dust/embers, god-ray sweep,
  velocity marquees, magnetic buttons with light sweep, text scramble, WebGL ripple on
  product images, route flash/wipe transitions.

## Assets & placeholders

See `CREDITS.md` and `TEXT_TO_IMAGE_PROMPTS.md`. Missing photos/copy render as dashed
`[Add: …]` chips; `[confirm]` markers are kept visible.
