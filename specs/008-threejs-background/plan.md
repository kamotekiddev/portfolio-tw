# Implementation Plan: Three.js sky background

**Spec**: [spec.md](spec.md)

## Approach
- `app/components/sky-scene.ts` (new, browser-only): builds the Three.js renderer, one full-screen shader quad that paints both skies and blends them with `uMix`, and a points cloud for stars and pollen. It exposes `setDark`, `setPointer`, `setAnimating`, `resize` and `dispose`.
- `app/components/SkyBackground.tsx` (new client component): renders the container and canvas, imports `sky-scene` dynamically after mount, and wires the theme class (MutationObserver), reduced motion, tab visibility, resize, mouse parallax and WebGL context loss.
- `app/(root)/(home)/layout.tsx`: mounts `<SkyBackground />` first in the home shell.
- `app/globals.css`: `.sky-background` layer and its CSS fallback skies, plus the translucent home header.

## Dependency rationale
`three` (and `@types/three` for TypeScript) is added because the owner asked for the background to be built with Three.js. The existing `ogl` dependency could draw the same scene with less code, but it is not what was requested. Three.js loads in its own chunk after mount, so the initial bundle does not grow.

## Constitution check
I spec first ✔ · II no content change ✔ · III progressive (CSS sky without JS or WebGL), AA contrast by capped shader colours, reduced motion ✔ · IV one client component and one browser module; new dependency documented above ✔ · V lint/tsc/build and browser checks: pending, see below

## Verification
Not run yet. The agent's shell could not reach the npm registry, so `three` is not installed. After `npm install three && npm install -D @types/three`, run `npm run lint`, `npx tsc --noEmit`, `npm run build`, then check both themes, a theme switch, reduced motion, and 390/768/1440 px in a browser. Graphify has not been refreshed.
