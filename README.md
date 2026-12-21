# Dr. Mithra G. Augustine | A Life That Inspired Generations

A digital tribute to Dr. Mithra Gandham Augustine, 14th Principal of Madras Christian College (1981–1989).
Live site (after deployment): https://andrewvijaykumar123.github.io/Dr.-Mithra-G.-Augustine/

## Purpose
A source-linked, accessible interactive tribute: story, timeline, MCC years, impact, institutional network, honours, photo
archive, video library, press archive, tributes, quotations, memorial and a memory-submission workflow.
Nothing is invented: every fact cites a source in `src/data/sources.ts`; gaps and conflicts are listed in [RESEARCH.md](RESEARCH.md).

## Stack
React 19, TypeScript, Vite, Tailwind CSS v4, Motion (Framer Motion), Lucide, React Router (HashRouter), Vitest, Playwright + axe-core.
GitHub Pages via GitHub Actions. No backend, database, API keys or paid services.

## Develop
```
npm install
npm run dev          # local dev server
npm run lint && npm run typecheck && npm test
npm run build        # production build to dist/
npm run preview      # serve the build at /Dr.-Mithra-G.-Augustine/
npm run e2e          # Playwright (needs Chrome; builds must exist: npm run build first)
```

## Content and media
All content lives in `src/data/*.ts` with types in `src/types/content.ts`. See [CONTENT_GUIDE.md](CONTENT_GUIDE.md),
[MEDIA_RIGHTS.md](MEDIA_RIGHTS.md), [SOURCES.md](SOURCES.md) and [DEPLOYMENT.md](DEPLOYMENT.md).

## Motion design

- Cinematic intro curtain (once per browser session; skippable by click or any key), Lenis smooth scrolling, route-transition curtain, a pinned horizontal timeline on desktop, masked heading reveals, animated counters, hero light particles and a gold cursor ring.
- Everything respects `prefers-reduced-motion`: the intro, smooth scroll, particles, cursor, curtain and pinned timeline are all disabled, and content is shown immediately.
- The intro is also skipped for automated browsers (`navigator.webdriver`) and deep links (`#/archive`, `#/sources`).
- Shared primitives live in `src/lib/motion.tsx` and `src/lib/smooth.tsx`; effects in `src/components/{Intro,Effects,Particles}.tsx`.
