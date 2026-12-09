# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

LEVEL UP! — a marketing/landing site (Italian copy) for a service that turns people into pixel-art characters in a personalized interactive "video game" story, delivered as a gift. React + TypeScript SPA built with Vite, single long-scrolling homepage plus a `/demo` page previewing the interactive-story format.

## Commands

- `npm run dev` — start Vite dev server
- `npm run build` — type-check (`tsc -b`) then production build via Vite
- `npm run lint` — run oxlint (see `.oxlintrc.json`)
- `npm run preview` — preview the production build

There is no test suite configured in this repo.

## Architecture

**Content/presentation split**: all copy, lists, and structured content live in `src/content/*.ts` (`copy.ts` for prose strings, `packages.ts`, `occasions.ts`, `faq.ts`, `howItWorks.ts`, `nav.ts`, `demoContent.ts`), typed via shared interfaces in `src/content/types.ts`. Components import from `COPY`/content constants rather than hardcoding strings — follow this pattern when adding or editing copy, and prefer editing the content file over the component when only text changes.

**Page composition**: `src/router.tsx` defines two routes (`/` → `HomePage`, `/demo` → `DemoPage`). `HomePage` is a flat composition of section components from `src/sections/*` in display order, each wrapped in `PageLayout` (Navbar + `<main>` + Footer). Each section is self-contained: `SectionName.tsx` + co-located `SectionName.module.scss`.

**Demo flow**: `src/demo/*` implements the interactive-story preview (`DemoChapter`, `DemoChoice`, `DemoDisclaimer`, `DemoVideoPlaceholder`), driven by `DEMO_CONTENT` in `src/content/demoContent.ts`. Much of this content is still explicit `[da definire]` placeholder text pending real story/asset content — preserve that placeholder convention when touching demo content rather than inventing final copy.

**Design system is NES.css re-themed**: the retro 8-bit look comes from `nes.css` (imported globally in `main.tsx`), re-skinned onto the LEVEL UP! palette in `src/styles/_nes-theme.scss` (overrides `.nes-btn.is-primary`, `.nes-container.is-dark/.is-accent`, `.nes-badge`, pixel font on buttons/badges/container titles only). When building new UI, reach for existing `nes-*` classes (`nes-container`, `nes-btn`, `nes-badge`) combined with a CSS module for layout/spacing, rather than custom components from scratch — see `src/components/Card/Card.tsx` for the pattern of composing `nes-container` variants with a module class.

**Styling tokens**: `src/styles/_tokens.scss` centralizes colors, fonts, spacing scale, radii, transitions, breakpoints, shadows, z-index — import via `@use 'tokens' as *` (or `'../../styles/tokens'` depending on depth) in component SCSS modules rather than hardcoding values. `src/styles/_mixins.scss` provides `reduced-motion`, `flex-center`, `visually-hidden`, `pixel-border`, `focus-outline`, `smooth-transition` mixins. Global element styles (headings use the pixel font, body text does not) live in `_global.scss`.

**Fonts**: four font roles declared in tokens — `$font-heading` (Space Grotesk, currently unused directly since headings use pixel font), `$font-body` (Inter), `$font-label` (Space Mono), `$font-pixel` (Press Start 2P, used for headings/buttons/badges/container titles — not body text, since pixel glyphs hurt readability at body size).

**CTA pattern**: all primary calls-to-action route through `CtaButton` (`src/components/CtaButton/CtaButton.tsx`), which links to `TYPEFORM_URL` in `src/content/nav.ts` (currently a placeholder URL pending the real Typeform). Don't add new ad-hoc contact mechanisms (mailto, WhatsApp links, etc.) — route new CTAs through this component/URL.

**Reduced motion**: respect `usePrefersReducedMotion` (`src/hooks/usePrefersReducedMotion.ts`) and the `reduced-motion` SCSS mixin for any new animation (e.g. the Hero carousel autoplay).

**Copy language**: all user-facing content is Italian. Code, comments in content files explaining placeholder/TBD status, and identifiers are in English/standard conventions — match existing files' mix (see comments in `copy.ts` and `demoContent.ts` marking content as "da definire"/"Proposta, modificabile").
