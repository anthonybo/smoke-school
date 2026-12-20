# Smoke School: notes for coding agents

A ten-minute interactive lesson on pellet-grill smoking (wings, ribs, tri-tip), built around one idea:
cook to temperature, not time. `README.md` describes the lesson, `docs/ARCHITECTURE.md` the structure,
`DESIGN.md` the visual system and `PRODUCT.md` the accessibility targets.

## Commands

```bash
npm run dev          # http://localhost:3000
npm run check        # lint, typecheck, unit tests, end-to-end tests: run before calling work done
npm test             # unit tests only
npm run test:e2e     # Playwright + axe against a production build on :3100
```

## Rules

- **Dependencies point one way.** `src/lib` has no React and no copy; `src/content` builds on it;
  `src/features` and `src/components` build on both. Nothing in `lib` imports `content` or `features`.
- **Every number on screen comes from `src/lib/sim`** or `docs/research/method.md`. Never type a cooking
  fact into copy.
- **Learner-facing words live in `src/content`**, not in components. Short, plain, about the cook and
  never about the person.
- **Accessibility is a requirement (WCAG 2.1 AA).** Native controls; one status region, through
  `announce()`; visible focus; 44px targets; a word alongside every colour or shape; no sideways scroll
  at 320px; reduced motion respected.
- **A step you leave stays in the DOM, hidden.** Effects clean up on hide and run again on show, so
  nothing global may depend on whether an element exists.
- **Stay inside the design system.** Ink, paper and flyer orange; green only on Pip's screen; Anton and
  Libre Franklin.
- **No file over 500 lines**, and no new dependency without a reason.

## Working here

- Read `MISTAKES.md` before changing an area, and add an entry when a fix turns out to be wrong.
- Measure what the learner sees, in a browser at phone and laptop sizes, not what the code implies.
- A new test must fail without its fix.
- Commit only when asked.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
