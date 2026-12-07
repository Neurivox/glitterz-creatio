# Glitterz Creatio Portfolio Website: Design

Date: 2026-12-07
Status: draft, awaiting approval

## Intent and why

Glitterz Creatio is a Bengaluru trousseau packing and event gift-wrapping studio (HSR Layout, Sector 2), owned by Neha Gupta (per the public Google listing). Tagline: "sparkle your memories". The business sells on visual attraction: customers decide by looking at photos of engagement ring platters, trousseau trunks, malas, hampers and floral work.

The studio needs a portfolio website that feels glamorous and memorable and turns browsing into a WhatsApp enquiry. The reference site (wraparts.in) is a plain Shopify store. The owner explicitly does not want something simple: use modern animation and design techniques freely.

The spelling of the brand is **Glitterz Creatio** (confirmed by the user). Use it everywhere. Do not use "Glitterzz".

## Goals

- A visually rich, animated single-page site that makes a first-time visitor say "wow" within five seconds.
- Showcase work by occasion: Engagement, Wedding, Trousseau, Baby Shower, Housewarming, Naming, Birthday and Festive/Corporate.
- Build trust with real proof: 4.9 stars from 107 Google reviews, 17K Instagram followers, 1K+ posts.
- One clear action: enquire on WhatsApp (+91 99020 11137), with the occasion prefilled in the message.
- Static site, no backend. Hostable free on Vercel, Netlify or GitHub Pages.
- Smooth on a mid-range phone (most visitors arrive from Instagram on mobile).

## Non-goals

- No cart, checkout, accounts, search or product catalogue.
- No prices shown (pricing is custom, "on request").
- No CMS or admin panel. Content lives in a typed data file the owner or developer edits.
- No backend, form handler or database.

## Anti-goals (failure even if it technically works)

- Looks like a generic template or a plain store.
- Animations that make it janky or slow on phones, or that hide content from people who prefer reduced motion.
- Gimmicks that bury the WhatsApp button.
- Real customers' names or personal details used in dummy content.

## Constraints

- Real photos are not available yet. Use dummy images (Unsplash or local placeholders) behind a single content file so they can be swapped without code changes.
- Public business facts to use (from Google, Instagram, WedMeGood): phone +91 99020 11137, address Flat 424, Mahaveer Season Apartment, 24th Main Rd, ITI Layout, Sector 2, HSR Layout, Bengaluru 560102, hours until 7:30 PM, tagline, rating figures. The user approved showing the address and phone publicly.
- The instagram handle is @glitterz_creatio. The website glitterzzcreatio.com does not resolve; do not link to it.
- Respect `prefers-reduced-motion`.
- Mobile-first layout.

## Approaches considered

1. **React + Vite + TypeScript, Tailwind, GSAP + Lenis + Framer Motion, small Three.js hero.** Maximum animation freedom, static output, best fit for a "glam" brief. Cost: more code and dependencies, WebGL needs a fallback. **Chosen.**
2. **Next.js static export.** Same libraries, plus routing and SEO tooling. Rejected: a single-page portfolio does not need it, and it adds build complexity.
3. **Plain HTML/CSS/JS with a few libraries.** Simplest to host. Rejected: hard to maintain a rich animated site with a content file and reusable sections.

Decision: approach 1. The user said to go ahead with the proposed stack and plan. This was the builder's choice, not a pick the user weighed against alternatives.

## Design

### Look and feel (proposal, not user-decided)

- Palette: ivory (`#FBF6EE`), blush (`#F3D9D6`), champagne gold (`#C9A24B` to `#E8D39A` gradient), deep rose-red (`#8E1B2E`), velvet dark (`#1A0B10`) for contrast sections.
- Type: high-contrast serif display (Cormorant Garamond or Playfair Display), an optional script accent for the tagline, and a clean sans (Inter or DM Sans) for body.
- Imagery: full-bleed, soft shadows, gold foil edges, film grain overlay.

### Sections (single page, in order)

1. **Preloader.** Gold shimmer logo reveal and a counter, then curtain-lift into the hero.
2. **Hero.** "Sparkle your memories". Floating platter image with mouse-follow parallax. Gold glitter and petal particles drift across (Three.js or canvas, with CSS fallback). Primary button: "Book your date" (WhatsApp).
3. **Marquee.** Infinite scrolling occasion names in large type.
4. **Proof strip.** Animated counters: 4.9 stars, 107 Google reviews, 17K+ followers, 1K+ creations.
5. **Occasion gallery.** Pinned horizontal scroll (GSAP ScrollTrigger). Each card is an occasion with image mask reveal and a light-sweep hover. Click opens a full-screen lightbox with a swipeable set of photos.
6. **Signature pieces.** Large editorial feature rows (ring platters, trousseau trunks, jaimala and milni malas, shagun envelopes, hampers) with parallax and text-split reveals.
7. **Process.** Four steps: Concept, Custom Design, Handcrafted, Delivered (with the "1 am delivery" dedication story). Scroll-driven line drawing.
8. **Reviews.** Carousel of short testimonial quotes (dummy text, clearly marked as placeholders in the data file). Ratings badge.
9. **Instagram strip.** Grid of images linking to @glitterz_creatio.
10. **Book your date.** Large call to action, WhatsApp button with prefilled message (occasion picker optional), phone, address, hours and a Google Maps link.
11. **Footer.**

### Interaction polish

- Smooth scrolling (Lenis).
- Custom cursor with a gold sparkle trail, disabled on touch devices.
- Magnetic buttons.
- Sticky floating WhatsApp button after the hero.
- Page-wide film grain and soft gold glow blobs.
- Heavy effects (particles, cursor trail, WebGL) are reduced or removed on small screens and when reduced motion is set.

### Content model

All copy, image URLs, occasions, reviews, contact details and stats live in one typed data module (for example `src/content/site.ts`). Dummy images are referenced by URL there. Swapping to real photos means editing this file and adding images to `public/images/`.

### Tech stack

Vite, React, TypeScript, Tailwind CSS, GSAP with ScrollTrigger, Lenis, Framer Motion, Three.js (or React Three Fiber) for the hero sparkle only. Fonts from Google Fonts.

### Quality bar

- Lighthouse performance target of 85+ on mobile with dummy images (lazy loading, responsive sizes, WebP where possible).
- Works at 360px width and up. No horizontal page scroll.
- Keyboard focus visible, image alt text, sufficient text contrast on gold and ivory.
- Plain build check (`npm run build`) passes with no type errors. Visual check in a real browser at desktop and mobile widths before handoff.

## Calls made after builder check (author's calls, not user-decided)

- **Hero particles:** 2D canvas drift on all devices as the baseline. Three.js (lazy-loaded) only on desktop with WebGL, no reduced-motion, and a fine pointer. Reduced motion or no WebGL: static gold glow, no particles. Small screens: fewer particles, same canvas 2D.
- **Animation library split:** GSAP + ScrollTrigger owns all scroll-driven work (pinning, parallax, counters, line drawing). Lenis owns smooth scroll and is wired to ScrollTrigger. Framer Motion owns component transitions only (lightbox, preloader exit, hover/tap). The list is a ceiling: drop a library if it ends up unused.
- **Gallery fallback:** pinned horizontal scroll on desktop with a fine pointer and no reduced-motion. On touch devices, narrow screens or reduced motion it becomes a native swipe row (scroll-snap). Keyboard users can tab through cards in both modes.
- **Occasions:** 8 fixed occasions, 5 to 6 dummy photos each, uneven counts allowed by the schema.
- **WhatsApp message:** short English template, for example "Hi Glitterz Creatio, I'd like to enquire about {occasion} packing." with a generic fallback "Hi Glitterz Creatio, I'd like to enquire about your packing and hampers." The lightbox has an "Enquire about this" button that uses the occasion. Hindi or Kannada versions can be added later in the content file.
- **Dummy content:** generic floral and gift imagery is acceptable, each placeholder flagged in the content file. Review quotes are invented placeholders and must be replaced with real reviews before launch. Stats (4.9, 107, 17K, 1K+) come from public listings and may be shown. The "1 am delivery" story comes from the studio's own Instagram reel.
- **Owner name:** Do not put Neha Gupta's name in the page, meta tags or structured data until the owner confirms. The business name, phone, address and hours are used.
- **Hosting:** root-path hosting (Vercel or Netlify). Vite `base` stays `/`.

## Left to the builder

- Exact particle implementation (Three.js versus canvas 2D) as long as the fallback works.
- Exact easing, durations and section heights.
- Choice of dummy image sources and the placeholder review text.
- Whether to include an optional occasion picker in the enquiry area.
- SEO basics (title, meta description, Open Graph tags, local business structured data using the public facts above).
