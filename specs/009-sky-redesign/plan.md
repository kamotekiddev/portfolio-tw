# Implementation Plan: Sky redesign

**Spec**: [spec.md](spec.md)

## Approach
- New: `app/components/MobileMenu.tsx` (client; wraps the nav and theme toggle, one toggle instance in the DOM), `app/(root)/(home)/components/BlogSection.tsx`, `app/(root)/blog/components/BlogIndex.tsx` (client; topic filter), `app/data/format-date.ts`.
- Rewritten: Header, Logo, Footer, every home section, the blog index page; MainNav order (Blog before Contact); PageMotion selectors.
- Data: `projects.ts` gains `architecture` for BukidLink and proofread summaries; `experiences.ts` gains one-line `summary` fields; types updated.
- `app/globals.css`: glass tokens in `:root`/`.dark` (light `--muted` darkened to #4a5952 for glass contrast); old header/home/blog-index rules replaced by the redesign block; theme toggle, `.button`, `.text-link`, article styles unchanged. Geist Mono added as `--font-mono`.
- `SkyBackground` also mounts in the blog layout.
- Post page: `[slug]/page.tsx` rewritten; new `ArticleSectionSpy.tsx` (client) and `PostNav.tsx`; `PostMeta.tsx` and its CSS removed (no longer used).

## Constitution check
I spec ✔ · II content from existing data, proofread copy ✔ · III no-JS navigation and listing, AA contrast, reduced motion ✔ (browser check pending) · IV no new dependency ✔ · V checks: partial, below

## Verification
- Passed here: `npx tsc --noEmit`, `npm run lint`.
- Not run here (the agent's shell is Linux; node_modules hold macOS binaries): `npm run build`, `npm run test:blog`, `npm run test:blog:e2e`.
- Expected Playwright updates: `nav.spec.ts` (current item is now an accent pill, no underline; nav order), `theme.spec.ts` (header geometry), `blog.spec.ts` (index markup: `.blog-post-card` and the "Blog" h1 were replaced).
