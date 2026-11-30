# Top Arena — Clash Royale landing site + /blog + /strategies

## Context
User provided `clash-royale-landing.zip` (static HTML/CSS landing page for
"100 Clash Royale Strategies") and two HTML content samples in the repo root.
They want the Next.js app turned into that playful Clash Royale style ("hazla
genial"), plus real `/blog` and `/strategies` routes.

## Acceptance criteria
1. Home page follows the zip design: navy/blue/sky/gold/red/cream palette,
   Lilita One + Nunito fonts, hero with book cover + email capture, stats bar,
   three-pillar cards, dark strategy tiles, FAQ, CTA and fan-guide footer.
2. `/blog` exists with featured article + article grid, category filters and
   readable article detail pages (`/blog/[slug]`).
3. `/strategies` exists with search/filter over real strategy data derived from
   the user's HTML samples (Hog 2.6, Log Bait, Golem Beatdown + core principles).
4. Shared header/footer with working internal nav and active states; responsive,
   accessible, keyboard-friendly, no fake backend wiring (email form reveals a
   local PDF download and states that email capture can be connected later).
5. Book assets (cover image + PDF) copied from the zip into `public/`.
6. `npm run lint`, `npx tsc --noEmit`, `npm run build` all pass.
7. Final diff has no secrets/stray files, review findings fixed and checks rerun.

## Plan
- [x] Analyze zip design, existing app, Next 16 docs, content samples.
- [ ] Copy assets, rebuild `globals.css` design system + fonts + shared layout.
- [ ] Build shared header/footer + subscribe form components.
- [ ] Rewrite `app/page.tsx` to match the zip landing page.
- [ ] Add `/strategies` (client search/filter + detail data).
- [ ] Add `/blog` (listing + article detail pages).
- [ ] Run lint/typecheck/build, fix findings, review diff, report.

## Ownership
- Coordinator: `app/layout.tsx`, `app/globals.css`, `app/page.tsx`, shared
  components in `components/*`, `public/*`, `lib/content.ts`, config files.
- Agent A (exclusive): `app/strategies/**`, `components/strategy-browser.tsx`.
- Agent B (exclusive): `app/blog/**`, `components/blog-card.tsx`.
