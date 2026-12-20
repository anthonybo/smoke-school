# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router) + TypeScript + Tailwind v4, from Marker Learning's starter
(github.com/markerlearning/teach-me-takehome). Vitest for unit tests, Playwright + axe-core end to end.
Animation is CSS only (`motion-safe:` variants, a reduced-motion block, a pause switch). Runs locally; Vercel
hosting is planned, not done. No database yet;
progress is stored through a `ProgressStore` interface (localStorage now, Postgres later). Details in
`docs/ARCHITECTURE.md`.

## Users

- **Learner:** a pellet-grill beginner. Owns or just bought a pellet grill (a Traeger or similar), has
  grilled before, has never smoked meat. Wants to get a first cook right and understand why the steps work.
- **Evaluators:** Marker Learning's engineers, reviewing this as a frontend take-home. They judge the
  learning experience, the interaction, frontend quality, usability and accessibility, and how tradeoffs
  are explained. They will try it on desktop and on a phone, and may use a keyboard or screen reader.

## Product Purpose

**Smoke School** teaches one idea through three real cooks: **cook to temperature, not time.** The learner
sees what the smoker temperature does, what the meat's internal temperature means, and when to pull, for
party wings, pork ribs and tri-tip. Success: the learner can explain the stall and carryover, picks
sensible pull temperatures, and knows the USDA safe minimums versus texture targets.

## Positioning

A cook simulator the learner runs, not an article: they set the pit temperature, decide when to wrap or
pull, watch the internal temperature move, and get feedback on what happened, why, and what to try next.
Teaches the method professionals use, synthesized from sourced research (`docs/research/method.md`).

## Operating Context

- Six steps, one URL each (`/learn/basics` … `/learn/check`); browser Back works.
- Scoped to the brief: a short lesson with one meaningful interaction on every step.
- Used on a recent desktop browser and a phone.

## Capabilities and Constraints

- Steps: basics (an opening guess, then four terms), wings (worked example: low-only vs
  smoke-low-finish-hot), ribs (guided practice, mild stall, wrap decision), tri-tip (independent practice:
  pull before sear, carryover), slicing against the grain, and a final step of four decision questions
  (one on a cut the lesson never cooked), the learner's three cooks side by side, and a card to keep.
- Each first cook asks for one guess before it runs and shows the guess against the result. The opening
  guess on Basics is answered on the final step. Reasons and sources: `docs/research/pedagogy-principles.md`
  and `docs/research/online-learners.md`.
- The simulator is a simplified teaching model, not a cooking timer; the UI says so.
- Food safety stated plainly: USDA minimums 165°F poultry, 145°F + 3-minute rest for whole beef and pork
  cuts; medium-rare tri-tip is below USDA's number and the app says so.
- Terminology: pit (smoker) temperature, internal temperature, the stall, wrap (Texas crutch), carryover,
  pull temperature, reverse sear, against the grain.
- No three.js/Blender for now (time, phone performance, screen-reader access).
- Cook methods (pit temps, wrap, pull temps) are the professional consensus in `docs/research/method.md`
  (research-based, not the author's personal numbers).

## Brand Commitments

- Name in the app: **Smoke School**. Repo: `bbq-smoking-sim`.
- Guide character: **Pip**, an original wired meat probe whose LCD face shows the meat's temperature
  (research: `docs/research/guide-character.md`). Pip points at what matters and speaks only in feedback,
  hints and key moments, one or two short lines; a "Hide guide" toggle keeps the text. No idle loops.
- The grill is a generic pellet grill: no brand names, logos, or copies of a real model.
- Voice: friendly, plain, second person ("Set the pit to 250°F…"), like a pitmaster showing a friend.
  No first-person claims about the author's own cooks. Every number comes from the research; where
  sources disagree, teach the chosen method and note the alternative in a line.
- Clean, purposeful animation is a goal from the start: every animation explains a change, a cause, or
  where to look.

## Evidence on Hand

- Sourced research with disagreements and estimates labelled: `docs/research/party-wings.md`,
  `docs/research/ribs.md`, `docs/research/tri-tip.md`, `docs/research/fundamentals.md`, `docs/research/method.md` (the chosen
  method, where sources disagree), `docs/research/guide-character.md` (research behind Pip, the guide).
- No photos of the author's cooks yet; don't fabricate any. No testimonials or user data.
- USDA figures: Verified Dec 18, 2026 on the live FSIS chart (last updated Apr 14, 2025): all poultry including wings 165°F; beef, pork, veal and lamb steaks, chops and roasts 145°F plus at least a 3-minute rest.

## Product Principles

1. **Show, don't tell:** the pellet grill is the centrepiece of every cook step: you set
   the temperature on its controller, see the meat on the grate and the smoke, and Pip is the probe in
   the meat showing its temperature. About 35 words of text per screen; the chart is a thin timeline
   under the grill, not the main event.
2. **Learn by doing:** every cook step has a decision with a visible consequence.
3. **Feedback teaches:** what happened, why, and what to try next. No scores, no empty praise.
4. **Honest numbers:** sourced, labelled, and clear about what's safe versus what tastes best.
5. **Small and polished over big and unfinished.**
6. **Works for everyone:** keyboard, screen reader, phone, reduced motion.

## Accessibility & Inclusion

**Accessibility is a primary requirement, not a polish pass. Target: WCAG 2.1 Level AA, met in full and
checked on every step**, plus the WCAG 2.2 AA additions where they apply (2.4.11 focus not obscured, 2.5.8
target size 24px). Marker builds for students with disabilities, so accessibility is judged directly.

Baseline: native controls first, focus moved to each new step's heading, feedback announced through an
always-present live region, the chart paired with a text summary and data table, colour never the only
signal, `prefers-reduced-motion` respected throughout.

WCAG 2.1 criteria this app is most exposed to, and how each is met:

| SC | What it asks | Here |
|----|----|----|
| 1.3.1 Info and relationships | Structure is in the markup | Headings per step, `<nav><ol>` stepper, fieldset/legend for choices, real `<table>` for chart data |
| 1.3.4 Orientation | Works in portrait and landscape | No orientation lock; flyer stacks on a phone |
| 1.4.1 Use of colour | Colour is never the only signal | Every state has a word or tick (done stub ✓, "You are here", STALL label, selected tile tick) |
| 1.4.3 Contrast (minimum) | Text 4.5:1, large 3:1 | Text is ink #151515 on orange (7.8:1), paper (16.6:1) or green (7.0:1), or orange on ink (7.8:1). **Never orange text on paper (2.1:1)** |
| 1.4.4 / 1.4.10 Resize, Reflow | 200% zoom; no 2-D scroll at 320 CSS px | Flyer collage becomes a single column; grill SVG scales; timeline keeps its table |
| 1.4.11 Non-text contrast | Controls, focus, chart lines 3:1 | Ink borders on every control and the LCD; green-on-orange (1.1:1) never used as a boundary |
| 1.4.12 Text spacing | Survives user spacing overrides | No fixed-height text boxes; tabs and bubble grow |
| 1.4.13 Content on hover/focus | Dismissible, hoverable, persistent | No hover-only content: term cards, the data table and the guide are click/keyboard toggles |
| 2.1.1 / 2.1.2 Keyboard, no trap | Everything by keyboard | Native buttons and radios (no range inputs); the slicing step uses radios, not drag |
| 2.2.2 Pause, stop, hide | Moving content can be stopped | Chimney smoke loops, so a remembered pause switch stops it: a round video-style pause button in the bottom-right corner of every grill picture, named "Pause smoke", with aria-pressed; cook playback (~4 s) and Pip's blink/hop are one-shot; reduced motion: nothing moves |
| 2.3.1 Three flashes | No flashing | Nothing flashes: only one-shot fades and the slow smoke loop |
| 2.4.3 / 2.4.7 Focus order, visible | Logical order, visible ring | DOM order matches the stacked phone order; ink ring on orange/paper, orange ring on ink |
| 2.4.6 Headings and labels | Descriptive | "Step 3 of 6: Ribs" titles; Next/Back named for their destination |
| 2.5.1 / 2.5.2 Pointer gestures, cancellation | Single pointer, up-event | No drag-only or multi-touch; native click activation |
| 2.5.3 Label in name | Accessible name contains visible text | Picture tiles are labelled radios whose names start with their caption ("Foil") |
| 3.3.1 / 3.3.2 Errors, labels | Labelled inputs, clear errors | Every control has a visible label; quiz feedback names the fix |
| 4.1.2 Name, role, value | Custom widgets expose state | Native radios for every choice (pit temperatures included), `aria-pressed` on toggle chips, `aria-expanded` on disclosures, `aria-current="step"` on the tabs |
| 4.1.3 Status messages | Announced without focus | One always-mounted `role="status"` region: cook start and result, quiz answers, and the ribs cook's turning points (the stall, the wrap). Pip's other lines are not announced |

Verified by: axe-core (wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa tags) on every step in Playwright, a
keyboard-only walk of all six steps (e2e), focus tests (e2e), layout measured at 320–1440px (no sideways
scroll, no clipped or overlapping labels), and the WCAG 1.4.12 text-spacing overrides (second round:
a manual audit found a clipped focus ring on done tabs, tabs overlapping at 640px and focus lost after the
home page's Start over; all fixed and covered by e2e tests). **Still to do: a manual VoiceOver pass.** Automated checks catch roughly a third of issues, so the manual passes are not optional.
