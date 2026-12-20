# Smoke School

An interactive tutorial that teaches a pellet-grill beginner to smoke party wings, pork ribs and tri-tip,
built around one idea: **cook to temperature, not time.** Take-home for Marker Learning's "Teach Me" brief
(`docs/BRIEF.md`).

You run three cooks on a drawn pellet grill: set the pit on the grill's controller, make the cook's one
decision (finish hot, wrap at the stall, when to pull), and watch the meat's temperature climb on Pip, the
probe guide, while the cook curve draws underneath. Each cook ends with feedback in three parts: what
happened, why, and what to try next.

| Step | You do | It teaches |
|---|---|---|
| 1 Basics | Open four term cards; the grill points at each part | Pit vs internal temperature, the stall, carryover |
| 2 Wings | Run "low the whole way", then "low, then hot" | Same 175°F, different skin: a hot finish renders it |
| 3 Ribs | Set the pit, pick foil / paper / no wrap | The stall, and that a wrap pushes through it |
| 4 Tri-tip | Pick a pull temperature before the sear | Carryover: pull ~20°F early |
| 5 Slice | Pick where to split it and which way to slice | Two grain directions; cut across each |
| 6 Check | Three questions, each with its why | Retrieval, plus a summary |

## Run it

Node 22 (`.nvmrc`).

```bash
npm ci
npm run dev          # http://localhost:3000
```

The build fetches two Google Fonts (Anton, Libre Franklin) through `next/font/google`, so it needs network
access.

## Checks

```bash
npm run lint         # ESLint: Next + jsx-a11y recommended as errors, max 500 lines per file
npm run typecheck    # next typegen && tsc --noEmit
npm test             # Vitest: simulator model, feedback rules, progress store, tutorial reducer
npm run test:e2e     # Playwright + axe-core, desktop Chrome and Pixel 7, against a production build
npm run check        # lint + typecheck + unit tests + e2e, in that order
```

There is no separate build step in `check`. The production build runs inside Playwright's `webServer`
(`npm run build && npm start` on port 3100). Locally, if something already answers on :3100, Playwright
reuses it (`reuseExistingServer`) and skips the build, so stop any old server first if you want a fresh
build. On CI it always builds.

First e2e run on a new machine: `npx playwright install chromium`.

## Accessibility

Target: **WCAG 2.1 AA in full**, plus WCAG 2.2's focus-not-obscured and 24px target rules. The
criterion-by-criterion plan is in `PRODUCT.md` (Accessibility & Inclusion). What's built:

- Native controls throughout: every choice is a radio in a fieldset with a legend, drawn as a picture tile;
  the grill's controller is a radio group; term cards and the data table are `aria-expanded` disclosures.
- One URL per step; the step's `<h1>` takes focus after you move between steps; titles read "Step 3 of 6:
  Ribs"; the tabs are a `<nav><ol>` with `aria-current="step"`; browser Back works.
- One always-mounted `role="status"` region announces cook results and quiz answers (WCAG 4.1.3).
- The cook chart is decorative; a sentence summary and a full data table carry the same numbers.
- Every state is a word as well as a shape: done tabs say "(done)" and keep a torn stub with a tick, the
  current tab says "You are here" (just "here" below 1280px wide), results carry a tag ("Result", "Close", "Try again").
- Colour pairs were measured: text is ink on orange (7.8:1), paper (16.6:1) or green (7.0:1). Orange is
  never used as text on paper (2.1:1).
- Reduced motion: cooks jump straight to the result; CSS motion is cut to near zero.
- Reflows to 320px with no sideways scrolling.

Automated: axe (wcag2a/aa, wcag21a/aa, wcag22aa) passes on all seven pages and on a finished cook with the
data table open, on desktop and phone. Keyboard: an e2e test walks all six steps using only focus +
Space/Enter; focus tests cover arriving from the home page, Start over, and the focus ring on done tabs.
Measured in a browser at 320, 390, 640, 768, 1024, 1280 and 1440px: no sideways scroll, no clipped tab
labels, no overlapping chart labels; WCAG 1.4.12 text-spacing overrides at 320 and 1280px. A second-round
manual audit found what axe could not (a clipped focus ring, tabs overlapping at 640px, focus lost after
Start over); those are fixed and tested.
**Not yet done:** a manual VoiceOver pass.

## Tradeoffs

- **A simplified heat model, on purpose.** Core temperature follows Newton's law of heating toward the pit
  temperature, slowed inside a stall band for ribs, plus fixed carryover after the pull. Constants are
  tuned so cook times land near the sourced ones (tests check this). It teaches the shapes (the stall,
  carryover, hot finish) honestly; it is not a cooking timer, and the UI says "simplified model".
- **The whole cook is computed at once**, then played back over about 4 seconds. Tests check the numbers;
  the animation can never change the result.
- **One decision per cook.** Ribs also let you set the pit; wings and tri-tip fix it to the method being
  taught. More knobs would mean more words per screen (target: about 35).
- **The method is the professional consensus from research, not personal numbers.** Where sources
  disagree it picks the most-cited option and notes the other (`docs/research/method.md`).
- **Progress lives in localStorage** behind an async `ProgressStore` interface, so a Postgres-backed store
  can replace it in one place (`docs/ARCHITECTURE.md`, "Adding Postgres later").
- **An unknown step URL returns a 200 with a noindex 404 page.** With Next 16 Cache Components the page
  shell streams first; this is the documented behaviour.
- **Feedback text lives in `lib/sim/evaluate.ts`** next to the rules that choose it, rather than in
  `content/`. Faster to build and test together; it would move if the copy needed translating.

## Known limitations

- The model ignores meat thickness, humidity, lid opening and wind. Times are estimates.
- Wing "crispness" is a simple rule (about 8 minutes of 375°F+ pit), a teaching threshold, not a measurement.
- USDA figures: verified Dec 18, 2026 on the live FSIS chart (last updated Apr 14, 2025): all poultry including wings 165°F; beef, pork, veal and lamb steaks, chops and roasts 145°F plus at least a 3-minute rest.
- On a slow connection, a choice tapped before the page finishes loading (before React hydrates) can show
  as selected but not register: the native radio checks, React's state doesn't change. Not fixed. The
  e2e tests wait for hydration (`gotoReady` in `e2e/helpers.ts`), so they don't hit it. A fix would be to
  render the choices disabled until hydrated, or to read the native radio state when Start is pressed.

## With more time

- A manual VoiceOver pass, and fixes from it.
- Let the learner do the bend/probe test on the ribs; today the feedback describes it at ~200°F.
- A sear phase you can watch on the tri-tip, rather than a dotted carryover tail.

## Tools and AI use

- Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4 (from Marker's starter),
  Vitest + Testing Library, Playwright + @axe-core/playwright. Animation is plain CSS.
- **AI:** Built with Claude Code (Anthropic's coding agent). It did the research in `docs/research/`
  (with sources; estimates labelled), the plan and architecture docs, the visual direction rounds, and wrote
  the code and tests, with me directing scope, reviewing and deciding. The illustrations are hand-authored
  SVG written by the agent; no generated images.
- The design-direction mocks in `.impeccable/mocks` were made with the Impeccable design plugin for
  Claude Code.
- The independent reviews (two rounds: code, logic, accessibility, visual, completeness) were run as
  Claude Code subagents. Their fixes were checked by the unit and e2e tests.


## Layout

`src/lib/sim` (model, feedback rules, plans; no React) · `src/features` (tutorial shell, simulator UI,
one folder per step) · `src/components` (illustrations, shared controls) · `src/content` (words) ·
`docs/` (brief, plan, architecture, sourced research). See `docs/ARCHITECTURE.md`.
