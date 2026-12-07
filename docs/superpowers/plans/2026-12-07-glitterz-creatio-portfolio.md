# Glitterz Creatio Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a glamorous, animated, single-page static portfolio for Glitterz Creatio that converts visitors to WhatsApp enquiries.

**Architecture:** Vite + React + TS single page. All copy, images, stats and contact data live in `src/content/site.ts`. Sections are thin components composed from a small set of reusable motion primitives (`Reveal`, `SplitText`, `Magnetic`, `Marquee`, `Counter`, `Parallax`). Scroll work uses GSAP ScrollTrigger on top of Lenis. Component transitions use Framer Motion.

**Tech Stack:** Vite, React 18, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), GSAP + ScrollTrigger, Lenis, Framer Motion, Three.js (lazy, desktop only), Vitest.

**Spec:** `docs/superpowers/specs/2026-12-07-glitterz-creatio-portfolio-design.md`

## Global Constraints

- Brand spelling is exactly "Glitterz Creatio". Never "Glitterzz".
- Tagline: "sparkle your memories".
- Phone / WhatsApp: +91 99020 11137 (`wa.me/919902011137`).
- Address: Flat No 424, Mahaveer Season Apartment, 24th Main Rd, ITI Layout, Sector 2, HSR Layout, Bengaluru 560102. Hours: open until 7:30 PM.
- Instagram: `https://www.instagram.com/glitterz_creatio/`. Do not link glitterzzcreatio.com.
- Stats: 4.9 rating, 107 Google reviews, 17K+ followers, 1K+ creations.
- Do not show the owner's name anywhere (page, meta, JSON-LD).
- No prices, no cart, no backend.
- Palette tokens: ivory `#FBF6EE`, blush `#F3D9D6`, gold `#C9A24B` to `#E8D39A`, rose `#8E1B2E`, velvet `#1A0B10`.
- Fonts: Cormorant Garamond (display), DM Sans (body).
- Respect `prefers-reduced-motion`. No horizontal page scroll at 360px.
- Heavy effects (WebGL, cursor trail) only on desktop with fine pointer.
- Vite `base` is `/`.
- Placeholder images and review quotes are flagged `placeholder: true` in the content file.
- No git repo exists in this folder. Skip commit steps unless the user runs `git init`.

## Review Focus

- Occasion with zero photos: lightbox must not open, card must not crash.
- Occasion names containing `&`, `'` or non-ASCII: WhatsApp URL must be correctly encoded.
- WebGL unavailable or throws: hero still renders with the 2D layer only.
- Reduced motion set: no pinned scroll, no particles, no preloader delay, content fully visible.
- 360px width: no horizontal overflow in any section.
- Image fails to load: card keeps its size and blush background, no layout jump.

## File Structure

```
index.html                     fonts, meta, JSON-LD
src/main.tsx, App.tsx          mount, section composition
src/styles/index.css           tailwind import, @theme tokens, grain, utilities
src/content/site.ts            ALL content (typed)
src/content/types.ts           Occasion, Review, Piece, Step types
src/lib/whatsapp.ts            waLink(occasion?)
src/lib/env.ts                 canHover(), prefersReducedMotion(), hasWebGL()
src/hooks/useMotionMode.ts     'full' | 'lite' | 'none'
src/components/motion/         SmoothScroll, Reveal, SplitText, Magnetic, Marquee, Counter, Parallax
src/components/ui/             Button, SectionHeading, SafeImage, Cursor, Grain, FloatingWhatsApp, Preloader
src/components/fx/             SparkleCanvas (2D), HeroGL (three, lazy)
src/sections/                  Hero, MarqueeBand, Proof, Occasions, Lightbox, Pieces, Process, Reviews, InstagramStrip, Book, Footer
tests/                         whatsapp.test.ts, content.test.ts
```

---

### Task 1: Scaffold, theme and tooling

**Files:**
- Create: project config (`package.json`, `vite.config.ts`, `tsconfig*.json`, `index.html`), `src/main.tsx`, `src/App.tsx`, `src/styles/index.css`

**Interfaces:**
- Produces: Tailwind theme tokens `--color-ivory|blush|gold|gold-soft|rose|velvet`, font families `font-display`, `font-body`; utility class `.text-gold-gradient`; npm scripts `dev`, `build`, `test`.

- [ ] **Step 1:** Scaffold with `npm create vite@latest . -- --template react-ts` in the project folder (keep `docs/`). Install `tailwindcss @tailwindcss/vite gsap lenis framer-motion three @types/three` and dev deps `vitest jsdom @testing-library/react`.
- [ ] **Step 2:** Configure `@tailwindcss/vite` plugin and vitest (`environment: 'jsdom'`). Define the palette and fonts in `@theme` in `src/styles/index.css`. Load fonts via Google Fonts link in `index.html`. Add `.text-gold-gradient` (background-clip text) and a `body` ivory background.
- [ ] **Step 3:** Run `npm run build`. Expected: succeeds with no type errors.

### Task 2: Content, WhatsApp util and env helpers (TDD)

**Files:**
- Create: `src/content/types.ts`, `src/content/site.ts`, `src/lib/whatsapp.ts`, `src/lib/env.ts`, `src/hooks/useMotionMode.ts`, `tests/whatsapp.test.ts`, `tests/content.test.ts`

**Interfaces:**
- Produces: `waLink(occasion?: string): string`; `type MotionMode = 'full' | 'lite' | 'none'`; `useMotionMode(): MotionMode` (`none` if reduced motion, `lite` if coarse pointer or width < 768, else `full`); `site` object exporting `brand`, `contact`, `stats`, `occasions: Occasion[]`, `pieces`, `steps`, `reviews`, `instagram`.
- `Occasion = { id: string; name: string; blurb: string; cover: string; photos: string[]; placeholder: boolean }`.

- [ ] **Step 1:** Write failing tests:
  - `waLink()` returns `https://wa.me/919902011137?text=` plus the encoded generic message "Hi Glitterz Creatio, I'd like to enquire about your packing and hampers."
  - `waLink("Baby Shower & Naming")` contains `Baby%20Shower%20%26%20Naming`.
  - `content.test.ts`: exactly 8 occasions, each `id` unique, every non-empty photos entry is a string, `site.brand.name === "Glitterz Creatio"`, no string anywhere in `site` contains "Glitterzz" or "Neha".
- [ ] **Step 2:** Run `npx vitest run`. Expected: FAIL (modules missing).
- [ ] **Step 3:** Implement the files. Occasions: Engagement, Wedding, Trousseau, Baby Shower, Housewarming, Naming Ceremony, Birthday, Festive & Corporate, each with 5 to 6 Unsplash floral or gift image URLs (`?auto=format&fit=crop&w=1200&q=70`) and `placeholder: true`. Include 4 invented placeholder reviews flagged as placeholders.
- [ ] **Step 4:** Run `npx vitest run`. Expected: PASS.

### Task 3: Motion and UI primitives

**Files:**
- Create: everything in `src/components/motion/` and `src/components/ui/` listed above.

**Interfaces:**
- Consumes: `useMotionMode`.
- Produces:
  - `SmoothScroll({children})`: starts Lenis, syncs with `ScrollTrigger.update`; no-op when mode is `none`.
  - `Reveal({children, as?, delay?, y?, mask?: boolean})`: scroll-triggered fade/slide, optional clip-path mask reveal; renders visible content when mode is `none`.
  - `SplitText({text, className?, stagger?})`: per-word masked rise animation.
  - `Magnetic({children, strength?})`: pointer-attracted wrapper; no-op on touch or `none`.
  - `Marquee({items: string[], speed?, reverse?})`: CSS infinite marquee.
  - `Counter({to: number, decimals?: number, suffix?: string})`: counts up on view.
  - `Parallax({children, speed?})`: GSAP scrub translateY, disabled in `none`.
  - `Button({href, variant: 'gold'|'ghost', children})`, `SectionHeading({eyebrow, title})`, `SafeImage({src, alt, className})` (blush bg placeholder, fade-in on load, `loading="lazy"`, keeps aspect box on error).
  - `Cursor()` (gold sparkle trail, fine pointer + `full` only), `Grain()` (fixed SVG noise overlay, `pointer-events-none`), `FloatingWhatsApp()` (appears after hero via ScrollTrigger), `Preloader({onDone})` (gold shimmer wordmark, curtain lift, skipped when `none`).

- [ ] **Step 1:** Add a test for `Counter` and `SafeImage` with RTL: Counter renders the final value immediately when motion mode is `none`; SafeImage renders an `img` with `loading="lazy"` and does not throw on `error` event.
- [ ] **Step 2:** Run tests, expect FAIL. Implement components. Run tests, expect PASS.
- [ ] **Step 3:** Wire `SmoothScroll`, `Cursor`, `Grain`, `FloatingWhatsApp`, `Preloader` into `App.tsx`. Run `npm run build`. Expected: success.

### Task 4: Hero and sparkle effects

**Files:**
- Create: `src/components/fx/SparkleCanvas.tsx`, `src/components/fx/HeroGL.tsx`, `src/sections/Hero.tsx`

**Interfaces:**
- Consumes: `useMotionMode`, `hasWebGL`, `SplitText`, `Magnetic`, `Button`, `waLink`.
- Produces: `SparkleCanvas({density?: number})` (2D gold glitter and petals; renders nothing in `none`); `HeroGL` default export (three.js point sparkles with pointer parallax) loaded via `React.lazy` only when mode is `full` and `hasWebGL()`; `Hero()`.

- [ ] **Step 1:** Implement `SparkleCanvas` with a `requestAnimationFrame` loop, pausing on `document.hidden`, DPR capped at 2, fewer particles in `lite`.
- [ ] **Step 2:** Implement `HeroGL` wrapped in an error boundary that falls back to nothing.
- [ ] **Step 3:** Build `Hero`: velvet-to-rose gradient, split-text headline "Sparkle your memories", floating platter image with mouse parallax, ghost and gold CTAs ("Book your date" to `waLink()`, "See our work" to `#work`).
- [ ] **Step 4:** Run `npm run dev`, open at 1440px and 390px using the Playwright browser tools. Expected: hero animates, no console errors, no horizontal scroll.

### Task 5: Marquee band and Proof strip

**Files:**
- Create: `src/sections/MarqueeBand.tsx`, `src/sections/Proof.tsx`

- [ ] **Step 1:** `MarqueeBand` uses `Marquee` with the occasion names in large outlined serif type. `Proof` renders four `Counter` stats from `site.stats` in a glass card row (2x2 on mobile).
- [ ] **Step 2:** Add both to `App.tsx`. Verify in the browser at 390px and 1440px. Expected: counters animate once, no overflow.

### Task 6: Occasion gallery and Lightbox

**Files:**
- Create: `src/sections/Occasions.tsx`, `src/sections/Lightbox.tsx`

**Interfaces:**
- Consumes: `site.occasions`, `SafeImage`, `waLink`, `useMotionMode`.
- Produces: `Occasions()` with `id="work"`; `Lightbox({occasion, startIndex, onClose}: {occasion: Occasion; startIndex?: number; onClose: () => void})`.

- [ ] **Step 1:** Write a test for `Lightbox`: with 3 photos, ArrowRight moves to image 2, Escape calls `onClose`, and the "Enquire about this" link `href` equals `waLink(occasion.name)`.
- [ ] **Step 2:** Run test, expect FAIL. Implement `Lightbox` (Framer Motion `AnimatePresence`, drag to swipe, keyboard nav, focus trap, body scroll lock). Run test, expect PASS.
- [ ] **Step 3:** Implement `Occasions`: in `full` mode a GSAP pinned horizontal track (cards with mask reveal and light-sweep hover); in `lite` or `none` a native scroll-snap swipe row. A card with zero photos is rendered but not clickable.
- [ ] **Step 4:** Browser check at 1440px (pinned scroll runs through all 8 cards and releases) and 390px (swipe row). Expected: no horizontal page scroll, lightbox opens and closes.

### Task 7: Pieces, Process, Reviews, Instagram strip

**Files:**
- Create: `src/sections/Pieces.tsx`, `Process.tsx`, `Reviews.tsx`, `InstagramStrip.tsx`

- [ ] **Step 1:** `Pieces`: alternating editorial rows (image with `Parallax`, text with `SplitText`) for ring platters, trousseau trunks, malas, shagun envelopes and hampers. `Process`: four steps on a velvet background with a scroll-scrubbed gold line (SVG `stroke-dashoffset`) and the "1 am delivery" line in step 4. `Reviews`: drag carousel with star rating badge "4.9 from 107 Google reviews". `InstagramStrip`: 6-image grid linking to the Instagram profile with hover zoom.
- [ ] **Step 2:** Add to `App.tsx`. Browser check at both widths. Expected: no overflow, animations play once.

### Task 8: Book section, footer, SEO

**Files:**
- Create: `src/sections/Book.tsx`, `src/sections/Footer.tsx`; modify `index.html`

- [ ] **Step 1:** `Book`: large headline, occasion chips (selecting one updates the WhatsApp button href via `waLink(name)`), phone, address, hours, "Open in Maps" link (`https://www.google.com/maps/search/?api=1&query=` plus the encoded address). `Footer`: brand, tagline, Instagram link.
- [ ] **Step 2:** In `index.html` add title, meta description, Open Graph tags and `LocalBusiness` JSON-LD with name, telephone, address, openingHours text and `sameAs` Instagram. No owner name.
- [ ] **Step 3:** Add a test in `content.test.ts` that `index.html` does not contain "Neha" or "Glitterzz". Run `npx vitest run`. Expected: PASS.

### Task 9: Final verification

- [ ] **Step 1:** Run `npm run build` and `npx vitest run`. Expected: both pass with no errors.
- [ ] **Step 2:** Run `npm run preview`, then with Playwright check at 1440px, 768px and 360px: no horizontal scroll, no console errors, every section visible, WhatsApp links correct. Take one screenshot per width.
- [ ] **Step 3:** Emulate reduced motion with `browser_emulate_media`. Expected: no preloader delay, no pinned scroll, all content visible.
- [ ] **Step 4:** Report build size and any known gaps to the user. List what must be replaced before launch: real photos, real reviews, owner-name decision.
