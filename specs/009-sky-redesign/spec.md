# Feature Specification: Sky redesign of the home and blog pages

**Feature Branch**: `feat/threejs-background`
**Created**: 2026-12-04
**Status**: Implemented; TypeScript and ESLint pass; browser, Playwright and build checks not yet run (see plan.md)
**Input**: "Redesign this portfolio … now let's implement this new design." Design reference: the owner-reviewed "kamote.dev Redesign" canvas (Home, Blog and Backgrounds pages).

## Clarifications

### Session 2026-12-04
- Direction: sky-first with calmer type (owner's choice); Projects first after the hero; home and blog index on desktop and phone, both themes.
- The hero heading is "I design systems and build apps." (owner asked for a shorter title).
- On phones the theme toggle lives in the Menu panel (owner request); the open-menu state is part of the design.
- The nav says "Blog", not "Writing" (owner decision). Copy follows the proofread canvas.

## Requirements
- **FR-001**: Header is a floating glass bar: logo mark and name, Work · Experience · About · Blog · Contact, and the existing Auto/flip theme toggle. Below 760px the links and toggle move into a panel opened by a Menu button (Escape, outside click and choosing a link close it). Without JavaScript the links stay visible under the logo.
- **FR-002**: Home sections in order: hero (status chip, heading, intro, two actions, Now card), Selected work (AyosHub with its banner, BukidLink with an architecture diagram), Experience timeline with one-line summaries, About with portrait and six skill cards, the three latest blog posts, Contact panel, footer. All content comes from `app/data/`.
- **FR-003**: Blog index: "Notes from the work" with the post count, topic filter (All plus the most used topics), the latest post as a feature card, the rest grouped by year. Without JavaScript every post is listed.
- **FR-003a**: Blog post page: "Back to blog", date · reading time (words ÷ 200, rounded) · title · summary · topic tags; "On this page" as a sticky glass panel beside the post from 1024px (collapsed above it below), with the section being read marked `aria-current="location"`; the post on a solid glass panel (68ch, 18px); previous/next/all-posts links after it.
- **FR-004**: Surfaces are translucent glass over the Three.js sky, which now also shows on blog pages. Text keeps 4.5:1 in both themes (glass tokens plus the sky's capped brightness).
- **FR-005**: Semantic HTML, keyboard access, visible focus, 44px targets and reduced-motion behaviour are preserved; entrance motion never hides content.
