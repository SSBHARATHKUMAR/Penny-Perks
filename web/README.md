# Penny Perks — Marketing Website (`web/`)

Next.js (App Router) marketing site for [pennyperks.in](https://pennyperks.in). The 2026 restyle follows a modern editorial system: near-black layered surfaces, Penny orange accents, glass cards and overlay-driven motion.

This folder is intentionally separate from the existing `client/` (Vite) and `server/` apps.

## Stack

- Next.js 14 (App Router) + React 18
- Tailwind CSS
- GSAP + ScrollTrigger (one shared ticker with Lenis; POS offline story)
- Lenis (smooth scroll)
- Canvas 2D for the cheap lightning flash (no WebGL on any page now)
- Web Audio API (procedural thunder for lightning; no audio files)

## Type & colour

- Display: **Bricolage Grotesque** (variable, optical size axis).
- Body: **Geist**; labels/codes/counters: **Geist Mono** (both self-hosted via the `geist` package).
- Accent: **Instrument Serif** italic, one word per headline.
- Base `#0A0A0B` · surface `#111113` · hairline `rgba(255,255,255,0.08)` · light band `#F6F5F2` · accent `#FF6A1A` · gradient glow `#FFB27A`.

To try the alternative pair, in `app/layout.jsx` replace the Bricolage/Instrument imports with
`import { Sora, Manrope } from 'next/font/google'` and point `--font-display` at Sora and
`--font-body` at Manrope in `app/globals.css` (Unbounded + Inter works the same way).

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

Three suites run against the production or dev server:

- `tests/overlap.spec.js` — every homepage scene at 360, 390, 768, 1024, 1280, 1440,
  1920 and a landscape phone (844×390); fails if any two visible text elements overlap.
- `tests/mobile.spec.js` — every page at 320, 360, 390, 430, 768, 1280, 1440, 1920 and
  landscape; fails on horizontal overflow, clipped/overlapping text, body copy under 16px,
  or tap targets under 48px.
- `tests/polish.spec.js` — top bar (64px desktop / 56px mobile, Products mega-menu, mobile
  focus-trapped menu), unified buttons (48px `md`, equal pairs, gradient/sweep/press/focus),
  custom cursor (dot/ring/labels/press/text-input restore/leave), touch+lite guards and
  Lightning DPR cap, Sound toggle, form success/disabled state, reduced motion.

```bash
npx playwright install chromium   # once
PW_BASE_URL=http://localhost:3000 npx playwright test tests/polish.spec.js tests/mobile.spec.js tests/overlap.spec.js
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

**Important:** Leave existing **MX records unchanged** (email for `help@`, `hr@`, `ceo@`, `chair@` must keep working). Only change A/CNAME for web hosting.

## Content

Content is sourced from the Penny Perks Website Content Guide (Dec 2026). See `lib/content.js`.

- No customers, numbers, awards or dates were invented.
- Every missing image is an image slot in `content/images.ts` (see below); nothing else is a placeholder.

## Image slots

`content/images.ts` is the one place that lists every image slot on the site: slot name, file path, alt text and required size. Drop a file with the matching name into `public/images/`; it renders on the next build and nothing else needs editing. If the file is absent, the slot shows a clean neutral gradient card (no text, no dashed border, no label) so the layout never breaks.

The "To fill in" checklist in `TO_FILL_IN.md` lists only these slots and their file names.

## Forms

All forms send from the browser to Web3Forms (default) or EmailJS (alternative) - there is no backend endpoint. The delivery address `help@pennyperks.in` is bound to the service key/template in the service dashboard; the visitor never types or chooses it.

1. Sign up at [web3forms.com](https://web3forms.com) with `help@pennyperks.in` and verify that address.
2. Paste the access key into `NEXT_PUBLIC_FORM_KEY` (it is public by design - it only allows sending to the verified address).
3. If the service offers an allowed-domain setting, set it to `pennyperks.in`.
4. Optional EmailJS alternative: set `NEXT_PUBLIC_FORM_PROVIDER=emailjs` plus `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`; bind the template to `help@pennyperks.in`.
5. Optional Cloudflare Turnstile slot: set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` to enable it (disabled by default).

Spam protection: hidden honeypot field, minimum 2 second fill time and a client-side limit of one send per 30 seconds.

## Notes

- Every overlay animation (curtain, route wedge, menu, card/image reveals, spotlight, blend cursor, counters, hover overlays) has a `prefers-reduced-motion` version: a simple fade with content fully visible.
- Content is server-rendered and readable without JS; hidden-until-animated items only hide under the `.js` class and have a 1.5s safety reveal.
- The route wedge is a clip-path overlay that animates on top of navigation (navigation is never delayed). View Transitions are not wired in because Next 14's App Router does not expose a transition-aware navigation; the wedge is the cross-browser implementation of the same intent.
- Legal pages include a "review before launch" note and should be reviewed by a qualified professional.

## Motion & effects (summary)

- Page-load curtain (four panels, stroke-drawn monogram, < 1.6s, skipped on repeat visits/reduced motion).
- Route-transition orange wedge (`clip-path` polygon, two layers) driven by `usePathname`.
- Mega-menu header (desktop glass panels with staggered items) + mobile `clip-path: circle()` overlay with 50ms link stagger; background content scales to 0.96 and dims.
- Scroll-linked gradient mesh (three blurred blobs, damped CSS variables), damped orange spotlight, blend-mode cursor with contextual labels.
- Line-mask headline reveals with a one-pass orange sweep; count-up counters with a single soft ring pulse.
- Card/image reveal overlays (`clip-path: inset()` + image scale 1.15 → 1), magnetic tilt (max 6°) and slide-up hover overlays.
- Velocity-reactive marquees, the offline moment in the POS story (canvas 2D bolt + white flash), and Lenis driven by GSAP's ticker (`lagSmoothing(0)`).

## UI polish pass (Dec 2026)

Full proof, metrics and the 18-row animation audit live in
[`proof/polish/ANIMATION_AUDIT.md`](proof/polish/ANIMATION_AUDIT.md). Summary:

- **Top bar** — 64px desktop / 56px mobile; logo, Products, Services, Customers, Company,
  Sound toggle, burger on mobile. The old top-level Solutions link and top-bar Book a demo
  button were removed; `/solutions/*` remains in the Products mega-menu and footer, and
  Book a demo remains in the hero, mobile overlay, closing CTA and footer. Desktop menu links
  are centred; desktop mega-menu works on hover, pointer-fine click and keyboard; touch
  toggles and outside tap closes. Removing the top-bar CTA does not break home-page contact
  flow (hero CTA is above the fold; mobile overlay has Book a demo + Contact; footer CTA is
  on every route); inner pages now rely on their inline/footer CTA, which is the tradeoff to
  monitor.
- **Buttons** — one CSS-variable `.btn` system (`md`: 48px / 176px min / 0 28px padding /
  15px 600 / 999px radius; `sm`: 40px for nav & card links). Equal-width desktop pairs,
  full-width stacked mobile buttons (max 360px). Primary 135° orange gradient with 200%
  background-size sweep, arrow +4px, 2px hover lift + glow; secondary glass fill with 1px
  gradient mask border; 2px focus ring; disabled state; press scale 0.97 / 120ms on every
  input class. Touch uses the press state only; reduced motion removes sweep/lift.
- **Custom cursor** — fine-pointer desktop only: instant 10px dot + damped 36px ring
  (`1 - exp(-k·dt)`), 64px View/Drag/Next states, orange gradient disc on buttons,
  `mix-blend-mode: difference`, native cursor restored over text inputs, hidden on mouse
  leave, press shrink to 0.85. Never shown or hiding the native cursor on touch/coarse.
- **Mobile / lite** — no horizontal overflow at 320–1920 or landscape 844×390; 16px side
  gutters, 16px minimum body copy, 48px touch targets, safe-area insets, `dvh/svh` full-screen
  sections, sticky form submit actions, touch press fallbacks (no hover-only content),
  snap WorkSlider. Lite mode (`html.lite`, ≤767px or coarse pointer) shortens overlays,
  disables spotlight/custom cursor and caps Lightning DPR at 1.5.
- **Lightning** — bolt + glow is cached offscreen once per strike and blitted with the
  animated envelope (same visual/motion, lower per-frame work).
- **Verification** — `proof/polish/ANIMATION_AUDIT.md` (18 animation rows × desktop+mobile
  frame sequences), `proof/polish/animations.json`, `proof/polish/perf.json`,
  `proof/polish/before/` + `after/` screenshots and `lighthouse-after.json` (mobile
  Lighthouse 99–100, LCP ≤ 1.06s, CLS ≤ 0.027, 0 console errors across all 40 perf runs;
  first-load curtain visually uncovers at 1.53s desktop / 1.08s mobile, route wedge clears
  at 1.43s / 0.89s). Final regression: `npx playwright test tests/polish.spec.js tests/mobile.spec.js tests/overlap.spec.js`
  passes **284/284** (8 polish + 180 mobile + 96 overlap); `npm run lint` and `npm run build` are clean.
  Proof scripts: `scripts/polish-before.mjs`, `polish-after.mjs`,
  `polish-animations.mjs`, `polish-perf.mjs`, plus `scripts/lh-all.mjs`.

## Assets & logos

See `CREDITS.md` and `TEXT_TO_IMAGE_PROMPTS.md`. Missing photos render as neutral gradient
image slots (no text chips).

Supporting-program logos live in `public/logos/`: StartupTN, MongoDB, Auth0, Notion and Zoho
(for MSME). Sources and licences are recorded in `CREDITS.md`. StartupTN publishes its
official mark as PNG only, so `startuptn.png` is the official asset (no SVG is available);
the other four are SVG. All five logos are present, so no text-wordmark fallback is needed.
