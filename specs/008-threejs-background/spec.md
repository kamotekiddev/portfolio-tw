# Feature Specification: Three.js sky background

**Feature Branch**: `feat/threejs-background` (from local `main` at 8eac081; `origin` could not be fetched from the agent's shell, which has no SSH access)
**Created**: 2026-12-04
**Status**: Implemented; not yet installed, built or checked in a browser (see plan.md, Verification)
**Input**: "Draft a new background: greenish galaxy for dark mode and greenish sunny day for light mode … let's try it with three js." Design reference: the Green Galaxy and Sunny Day canvas mockups.

## Clarifications

### Session 2026-12-04
- Q: Which light theme? → A: The owner found the first sunny-day draft (sun, clouds, hills) childish and chose v3, Falling Leaves, over v2, Morning Light, from the design canvas.
- Q: Where does the background appear? → A: The whole home page, as a fixed layer behind every section (owner's choice). Blog routes are unchanged.
- Q: Does it follow the seasonal accent? → A: No. The owner asked for green in both modes, so the sky stays green in every season; only the accent and contact tokens change with the season, as before.

## User Scenarios & Testing

### User Story 1 — A living sky behind the portfolio (P1)
A visitor opening the home page in dark mode sees a slowly drifting green nebula with twinkling stars; in light mode, warm morning light with soft light shafts and sage-green and golden leaves tumbling slowly down the page. Switching the theme cross-fades between the two.
**Acceptance**: Both skies render behind the hero and every ground-coloured section; the surface and contact bands still cover it. A theme switch fades in about 600 ms.

### User Story 2 — It never gets in the way (P1)
**Acceptance**: All text stays readable; content, links and focus are unchanged; the page works without JavaScript or WebGL; reduced motion shows a still sky.

### Edge Cases
No JavaScript, no WebGL or a lost WebGL context, reduced motion (including changing it while the page is open), a hidden tab, phones (fewer points), touch input (no parallax), the circle-reveal theme transition, Auto theme changing at 06:00/18:00, and all six seasons.

## Requirements
- **FR-001**: A fixed, `aria-hidden`, pointer-transparent layer at `z-index: -3` in the root stacking context, below the surface bands (-2) and the seasonal ambient layer (-1), mounted by the home layout only.
- **FR-002**: Dark mode shows a green galaxy (nebula, Milky Way band, twinkling stars); light mode shows warm morning light (a top-right bloom, slow light shafts, a sage corner glow) with 3D leaves that fall, sway and tumble (22 on desktop, 12 on phones). Stars show only at night and leaves only by day. The scene follows the `dark` class on `<html>` and cross-fades on change.
- **FR-003**: Without JavaScript, WebGL, or before Three.js loads, a CSS gradient version of each sky is shown. The canvas fades in only after its first frame.
- **FR-004**: Body, muted and accent text MUST stay at or above 4.5:1 over any pixel of the sky in both themes. The shaders cap the night sky's brightness and keep the day sky near the light ground colour. Leaves are small, sparse, partly transparent decorations that pass behind text.
- **FR-005**: Motion is slow, capped at 30 fps and pauses in hidden tabs. With `prefers-reduced-motion: reduce` the sky renders one still frame and theme changes apply instantly.
- **FR-006**: Three.js loads in a separate chunk after mount, so it is not in the initial bundle. Pixel ratio is capped at 1.5; phones get 1,800 points instead of 4,000.
- **FR-007**: Every home background lets the sky show through (owner request, 2026-12-04): the header (80% ground with a blur), the Experience band (70% surface), the Contact band (75% contact) and the project archive panel (78% surface with a blur). Text on them keeps 4.5:1.

## Success Criteria
- **SC-001**: No change to Largest Contentful Paint from the initial bundle (Three.js is not in it).
- **SC-002**: Text contrast passes 4.5:1 in both themes at 390, 768 and 1440 px.
