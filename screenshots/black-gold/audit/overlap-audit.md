# Text Overlap & Layout Audit — Obsidian Black & Champagne Gold Refresh

- **Audit date:** 2026-12-16
- **Audit target:** local production build (`client/dist`) previewed at `http://127.0.0.1:4173`
- **Automated audit output:** `overlap-audit.json` (85 page/viewport combinations)
- **Interaction, link, image, console capture:** `interactions.json`
- **Screenshots:** `screenshots/black-gold/*-1440.jpg` and `screenshots/black-gold/*-390.jpg` plus overlay/interaction captures.

## Coverage

- **Core pages audited at all five requested breakpoints** (`1440×900`, `1024×768`, `768×1024`, `390×844`, `320×700`):
  `home`, `products`, `pos`, `lms`, `services`, `technology`, `about`, `careers`, `contact`, `customers`, `pricing`, `team`, `news`, `privacy`, `terms`, `refunds`.
  (13 unique routes × 5 viewports)
- **Additional routes audited at `1440×900` and `390×844`:**
  `solutions-restaurants`, `solutions-education`, `blog`, `trust`, `admin-login`, `client-login`, `forgot-password`,
  plus the `/career` alias.
- **Total:** 85 page/viewport checks. Every page was scrolled through before auditing and capturing so below-fold lazy images and scroll-triggered content were included.
- **Per-check assertions:** visible text-box overlap, text overflow/clipping, card boundary overflow, navigation collisions, document horizontal overflow, broken or zero-size images, clipped headings, and page errors.

## Real issues found and fixed

| Area / page | Original problem | Root cause | Fix | Verification |
| --- | --- | --- | --- | --- |
| POS cinematic mockup — Home, POS product page, `/solutions/restaurants` | The illustrative receipt label (`RECEIPT`) collided with the footer note `Swiggy · Zomato orders in one screen`; the receipt also collided with menu copy at 1024 and 1440. | Receipt was positioned **inside** the terminal base with negative bottom offset, sharing space with terminal/footer text; it was not anchored to the mockup stage. | Moved the receipt out of the terminal into its own absolutely positioned counter element (`bottom-[5%] right-[4%] z-10`, explicit responsive widths). | 0 text overlaps in audit at 320/390/768/1024/1440; scrolled screenshots reviewed. |
| POS kitchen display — Home, `/solutions/restaurants` | `KITCHEN DISPLAY · LIVE` and `KOT #1042` overlapped at 320px. | Both labels were absolutely positioned to separate left/right corners of a narrow frame with no wrap/intrinsic flow. | Replaced with a single flex-wrap header row (`inset-x-4 top-3 flex flex-wrap items-center justify-between gap-*`). | 320/390/768/1024/1440 audit clean; 390 mobile screenshot reviewed. |
| POS billing mockup — POS product page | Terminal appeared shifted/clipped on responsive widths. | Double transform: Tailwind `-translate-x-1/2 -rotate-[4deg]` stacked on top of CSS `translate3d(-50%)`/rotation. | Removed the duplicate utility transforms and used responsive width (`min-[480px]:w-[62%]`) with the CSS transform as the single positioning source. | Re-captured `pos-1440.jpg` and `pos-390.jpg`; no clipping or horizontal overflow. |
| Home services accordion | Closed panels exposed hidden description line boxes overlapping the helper text/section hint in the initial audit. | Descriptions are intentionally collapsed with `grid-template-rows: 0fr` + `overflow-hidden`; the initial scanner measured unclipped line boxes from collapsed rows. | Confirmed the panels are clipped correctly and expanded panels fit naturally with `1fr`; scanner updated to measure only the visible clipped rect and require meaningful vertical overlap, removing false positives. | Expanded each accordion state at 390/320 and visually reviewed; no visible overlap or clipped text. |
| About milestones timeline | Last milestone card clipped at 1440. | Fixed card width plus gap exceeded the available line width inside an `overflow-hidden` ancestor. | Corrected card widths/gaps and line width (`w-[224px] md:w-[228px]`, `gap-4 md:gap-5`, line `width: 100%`) inside the horizontally scrollable timeline; added pointer drag + arrow-key support for the scroll region. | 1440 screenshot reviewed; horizontal scroll is intentional and contained; no document overflow. |
| Product visual mockups (POS/LMS) | Hard-coded heights and non-wrapping chips could clip or overlap at narrow widths. | Fixed-height containers and non-wrapping flex chip rows. | Replaced fixed heights with responsive `min-h`/aspect ratios; LMS chips wrap and book grid collapses to 2 columns below 480px. | Full audit clean across all five breakpoints. |
| Global palette / surfaces | Aurora Wine values remained in 37 files; light-page cards had dark-on-dark or low-contrast helper text. | Legacy palette tokens/hex values were hard-coded across components. | Global Obsidian/Champagne token migration plus tone-aware `PageHero`, `SectionHeading`, `HorizontalStory`, `.light-page`/`.light-section`, `.card-light` and field/focus states. | Screenshots and audit across all routes; tests/build pass. |

### False positives reviewed

Tight display leading on masked hero/reveal headings (e.g. `.hero-line-inner`, `WordReveal` words) produces overlapping line-box rectangles without any visible glyph collision. The audit now clips text rects to their visible overflow ancestors and excludes shallow rectangle intersections (vertical intersection < 30% of the smaller text box). Remaining flagged items after those corrections: **0**.

## Final automated audit result

From `overlap-audit.json`:

- **85 / 85 page/viewport checks passed**
- Visible text overlaps: **0**
- Clipped text: **0**
- Card overflows: **0**
- Navigation collisions: **0**
- Document horizontal overflow: **0**
- Broken images: **0**
- Zero-size images: **0**
- Page errors: **0**

From `interactions.json` (48 screenshot/capture page loads at 1440 and 390):

- Bad images: **0**
- Horizontal overflow: **0**
- Page errors: **0**
- Links found: **603**; unknown/broken internal links: **0**
- Desktop Products dropdown opens: **yes**
- Mobile drawer opens, locks body scroll, and closes with Escape: **yes**
- POS FAQ accordion toggles `aria-expanded`: **yes**
- Contact form empty-submit shows validation alerts: **3**
- Careers application progress updates after entering name: **25%**
- Normal-motion home page: intro skip works, hero visible after intro, no runtime page errors
- Reduced-motion mode used for screenshot capture; motion sanity check run separately with normal motion.

## Screenshot verification

- Full-page screenshots at **1440×900** and **390×844** for every public route, legal page, solution, news/blog/trust page, and auth screen in `screenshots/black-gold/`.
- Desktop dropdown: `overlay-products-dropdown-1440.jpg`
- Mobile navigation drawer: `overlay-mobile-menu-390.jpg`
- Delete/validation states: `interaction-form-validation-contact.jpg`, `interaction-faq-open-pos.jpg`
- Hero viewport captures: `home-hero-1440.jpg`, `home-hero-390.jpg`
- Manual review covered palette consistency, contrast, photography cropping/alt labels, illustrative-preview labelling, responsive nav, image loading, and no clipped headings.

## Checks run

- `npm run lint` — passed (ESLint, 0 errors/warnings)
- `npm --prefix client test` — **7/7 passed** (Vitest)
- `npm --prefix server test` — **10/10 passed** (Node test runner)
- `npm run build` — **passed** (Vite production build; only the pre-existing >500 kB chunk-size advisory)
