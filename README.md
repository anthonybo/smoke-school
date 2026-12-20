<h1 align="center">Smoke School</h1>

<p align="center">
  <strong>The recipe said five hours. The ribs didn't read it.</strong><br>
  A ten-minute interactive lesson on pellet-grill smoking, built around one idea:<br>
  <em>cook to temperature, not time.</em>
</p>

<p align="center">
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-151515?style=flat-square&logo=nextdotjs&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black">
  <img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind-4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white">
  <img alt="WCAG 2.1 AA" src="https://img.shields.io/badge/WCAG-2.1%20AA-2FB673?style=flat-square">
  <img alt="81 unit tests, 57 end-to-end tests on desktop and phone" src="https://img.shields.io/badge/tests-81%20unit%20%C2%B7%2057%20e2e%20%C3%97%202%20devices-FF8A3D?style=flat-square">
</p>

<p align="center">
  <img src="docs/screenshots/ribs-guess.jpg" alt="The ribs step: a drawn pellet grill on an orange flyer, the learner's plan (no wrap, pit at 250°F) folded to one line, and the question 'When will Pip read 200°F?' with three time options. Their guess is flagged on the cook timeline underneath." width="100%">
</p>

<p align="center"><sub>A take-home for Marker Learning's "Teach Me" brief (<a href="docs/BRIEF.md">docs/BRIEF.md</a>). Every number on screen comes from a small heat model, not from a script.</sub></p>

---

## Contents

- [Why](#why)
- [The lesson](#the-lesson)
- [How it teaches](#how-it-teaches)
- [Quick start](#quick-start)
- [Checks](#checks)
- [Accessibility](#accessibility)
- [How it works](#how-it-works)
- [Project layout](#project-layout)
- [Tradeoffs](#tradeoffs)
- [Good to know](#good-to-know)
- [Tools and AI use](#tools-and-ai-use)

## Why

Every beginner's first smoke goes wrong the same way: the recipe gives a time, the clock runs out, and
the meat is not done, or was done an hour ago. Time is an estimate. The temperature inside the meat is
the measurement.

Reading that sentence does not change what anyone does at the grill. So Smoke School has you run three
cooks on a drawn pellet grill, guess what will happen before each one, and watch the guess meet the
curve. By the end you have seen wings, ribs and tri-tip finish at 56 minutes, three and a half hours and
70 minutes, and not one of them was ended by a clock.

## The lesson

Six steps, one URL each, about ten minutes. Progress is saved in the browser.

| Step | You do | It teaches |
|---|---|---|
| 1 Basics | Make one opening guess, then open four words | Pit vs internal temperature, the stall, carryover |
| 2 Wings | Guess which plan gives crisp skin, then cook both | Same 175°F inside, different skin: pit heat renders it |
| 3 Ribs | Set the pit, pick a wrap, guess the finish time | The stall, and what a wrap does to it |
| 4 Tri-tip | Pick a pull temperature, guess where it ends | Carryover: pull about 20°F early |
| 5 Slice | Pick where to split it and which way to slice | Two grain directions; cut across each |
| 6 Check | Four calls to make, then your own cooks side by side | Transfer to new cases, and a card to keep |

### Guess, cook, compare

The first time you press Start on a cook, it doesn't start. Your plan folds to one line and a single
question takes its place. Your guess is flagged on the timeline and the cook runs. The result card is
built to be read at a glance: the verdict, the figures that matter, your guess beside what happened,
and the step's options side by side with the method's pick marked.

<p align="center">
  <img src="docs/screenshots/ribs-result.jpg" alt="The ribs result: the cook curve with the stall band shaded and a flag where the learner guessed the finish. The result card shows the verdict, three large figures (time, time in the stall, bark), the guess beside the actual time, and the three wraps side by side with foil marked as the method's pick." width="100%">
</p>

Later cooks on the same step start straight away, with the last run kept as a dotted line, so trying a
different wrap or pull temperature costs one tap. Each option you cook fills in its row under "Which way
is best?".

"Show the numbers" opens the cook's data table in a drawer, with the rows where something happened
(stall, wrap, pull) picked out.

<p align="center">
  <img src="docs/screenshots/numbers-drawer.jpg" alt="The numbers drawer open on the right: a table of time, pit temperature and internal temperature, with the stall, wrap, unwrap and pull rows highlighted in orange. The page behind is dimmed." width="100%">
</p>

### An opening guess the lesson comes back to

Basics starts with a question, before any vocabulary: *the recipe says smoke for 5 hours; how far off
can that be?* It is not graded there. The final step answers it with the simulator's own spread and
shows where your rib cook sat in it.

<p align="center">
  <img src="docs/screenshots/basics.jpg" alt="The Basics step: the opening guess with three options at the top right, Pip the thermometer saying the cooks will settle it at the end, and the four words as tabs over one card, here showing the stall with a small curve." width="100%">
</p>

### Three cooks, three clocks, one rule

The last step asks four questions that are decisions, not recall, including a pork shoulder the lesson
never cooked. Each option explains itself. Then your own three cooks are drawn on one shared scale.

<p align="center">
  <img src="docs/screenshots/three-cooks.jpg" alt="Three small charts on one time scale: wings took 56 minutes and ended at 175°F, ribs took 3 hours 33 minutes and ended at 200°F, tri-tip took 1 hour 10 minutes and ended at 112°F. The caption reads: three different clocks, and no clock ended any of them; a temperature did." width="100%">
</p>

It ends with a card for your next real cook (pit setting, pull temperature and doneness cue for each
cut) and a button that prints the card alone on one page.

### On a phone

Same order, stacked: reading order, focus order and DOM order are the same thing at every width, down
to 320px.

<p align="center">
  <img src="docs/screenshots/phone-basics.jpg" alt="Basics on a phone: the opening guess is the first thing on the step." width="31%">
  &nbsp;
  <img src="docs/screenshots/phone-guess.jpg" alt="Tri-tip on a phone at the guess stage: the plan folded to 'Pull at 125°F' and three options for where it ends after the sear and rest." width="31%">
  &nbsp;
  <img src="docs/screenshots/phone-result.jpg" alt="Tri-tip result on a phone: the chart shows the pull, the carryover tail and the guess; the card says the guess was 125°F and it ended at 145°F." width="31%">
</p>

## How it teaches

Before the second round of work the lesson was reviewed against the learning-science literature
([docs/research/pedagogy-principles.md](docs/research/pedagogy-principles.md)) and against research on
how people behave in self-paced online lessons
([docs/research/online-learners.md](docs/research/online-learners.md)). Each design choice below traces
to those notes.

| What the lesson does | The idea behind it |
|---|---|
| Asks for a guess before each first cook, then draws it against the result | Predict, observe, explain: committing to a prediction makes the outcome informative |
| Result cards give the cause and a next move, never just right or wrong | Explained feedback outperforms verification-only feedback |
| Wings is mostly guided, ribs partly, tri-tip barely | Fading guidance as the learner gains footing; unguided discovery does poorly with novices |
| Opens with a question and returns to it at the end | A prequestion helps for the thing asked, if the lesson comes back to it |
| Final questions are new situations, one on an unseen cut | Retrieval and transfer, not recognition of sentences already read |
| Three cooks on one scale | Comparing cases side by side is what makes the common rule visible |
| Labels sit on the chart; one decision per cook; about 35 words a screen | Signalling, segmenting and coherence: less to hold in mind at once |
| No points, streaks, badges or praise lines | Evidence for gamification and mindset slogans in short lessons is weak or mixed |
| Feedback is about the cook, never the person | Failure messages about the task keep people trying |

**What this section does not claim.** Most effect sizes in the research notes come from abstracts or
secondary sources and are tagged that way in the files; only four papers were opened in full. No study
covers a ten-minute hobby lesson for adults, so everything here is extrapolated from courses, classrooms
and lab lessons. And the lesson itself has not been tested on learners: it follows the principles, which
is not the same as having been shown to work.

## Quick start

Node 22 (`.nvmrc`).

```bash
npm ci
npm run dev          # http://localhost:3000
```

The build fetches two Google Fonts (Anton, Libre Franklin) through `next/font/google`, so it needs
network access. There is nothing to configure: no database, no account, no environment variables.

## Checks

```bash
npm run lint         # ESLint: Next + jsx-a11y recommended as errors, max 500 lines per file
npm run typecheck    # next typegen && tsc --noEmit
npm test             # Vitest: heat model, feedback rules, guess builders, progress store, reducer
npm run test:e2e     # Playwright + axe-core, desktop Chrome and Pixel 7, against a production build
npm run check        # all four, in that order
```

`check` has no separate build step. The production build runs inside Playwright's `webServer`
(`npm run build && npm start` on port 3100). Locally, if something already answers on :3100, Playwright
reuses it and skips the build, so stop any old server first if you want a fresh one. On CI it always
builds.

First end-to-end run on a new machine: `npx playwright install chromium`.

## Accessibility

Target: **WCAG 2.1 AA in full**, plus WCAG 2.2's focus-not-obscured and 24px target rules. The
criterion-by-criterion plan is in [PRODUCT.md](PRODUCT.md) (Accessibility & Inclusion). What is built:

- **Native controls throughout.** Every choice, guess and answer is a radio in a fieldset with a legend,
  drawn as a paper tile. The four Basics words are a real tab list (arrow keys move through it).
- **One URL per step.** The step's heading takes focus after you move between steps; titles read
  "Step 3 of 6: Ribs"; the step row is a `<nav><ol>` with `aria-current="step"`; browser Back works.
- **One always-mounted status region** announces guess prompts, cook results and each answer's
  explanation (WCAG 4.1.3). Focus moves only to something your own action just brought up.
- **Charts have text equivalents.** The cook chart is decorative; a sentence summary and a full data
  table carry the same numbers. The table opens in a drawer built on a native modal dialog (Escape
  closes it, focus returns to the button). The three-cooks comparison states each time and temperature as text.
- **Every state is a word as well as a shape.** Done steps say "(done)" and keep a torn stub with a
  tick; the current step says "You are here"; results carry a tag ("Result", "Close", "Try again").
- **Measured colour pairs.** Text is ink on orange (7.8:1), paper (16.6:1) or green (7.0:1). Orange is
  never used as text on paper (2.1:1).
- **Motion.** With reduced motion set, cooks jump straight to the result. The one looping animation
  (chimney smoke) has a pause button on the drawing (WCAG 2.2.2).
- **Reflow.** No sideways scrolling down to 320px; the cook steps fit 1280×800 without scrolling in the
  plan and guess stages.

**Automated:** axe (wcag2a/aa, wcag21a/aa, wcag22aa) passes on all seven pages and on the states that
matter: a guess stage, a finished cook with the data table open, Basics with a word open, and the final
step with every answer explained and the reveal open, on desktop and phone. A keyboard-only test walks
all six steps.

**Not yet done:** a manual screen-reader pass (VoiceOver), and printing the card from Safari or on a
real printer (checked in Chromium only).

## How it works

- **A small heat model, computed all at once.** `src/lib/sim` has no React in it. Core temperature
  follows Newton's law of heating toward the pit temperature, slows inside a stall band for ribs, and
  gets a fixed carryover after the pull. A cook is simulated in one call and then played back over a few
  seconds, so the animation can never change the result and tests can check the numbers.
- **Guesses are built from the same model.** The ribs time options are the simulated finish times for
  each wrap at the pit temperature you chose; the tri-tip options are no rise, half the simulated
  carryover, and all of it. Unit tests check that exactly one option is right for every decision a
  learner can make.
- **Choices, not results, are saved.** Progress and a small `notes` object (opening guess, plans cooked)
  live in `localStorage` behind an async `ProgressStore` interface. The final step re-simulates your
  cooks from those choices.
- **Dependencies point one way.** `lib/sim` knows nothing about React, progress or copy; `lib/progress`
  builds on it; `content` builds on `lib`; `features` build on all three.
- **Six static routes.** Each step is its own prerendered page, all prefetched on entry, so moving
  between steps does not wait on the network. An unknown step is a real 404.
- **Words live apart from components** in `src/content`, except feedback sentences, which sit next to
  the rules that choose them in `src/lib/sim/evaluate.ts`.

More in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). The visual system (the "Cookout Flyer") is
specified in [DESIGN.md](DESIGN.md).

## Project layout

```
src/
  app/            routes: home, six step pages under learn/, not-found, global styles
  content/        learner-facing words, one file per area
  features/
    tutorial/     lesson shell: step row, progress context, resume prompt
    simulator/    cook stage, timeline chart, guess panel, feedback card, playback hooks
    steps/        one folder per step
  components/     illustrations (grill, meats, Pip) and shared controls
  lib/
    steps.ts      the six step ids, in order
    sim/          heat model, plans, feedback rules, guess builders (no React)
    progress/     saved progress and notes
    a11y/         reduced-motion and element-width hooks
e2e/              Playwright + axe specs
docs/             brief, plan, architecture, sourced research, screenshots
```

## Tradeoffs

- **A simplified model, on purpose.** Constants are tuned so cook times land near the sourced ones
  (tests check this). It shows the shapes honestly (the stall, carryover, the hot finish); it is not a
  cooking timer, and the screen says "simplified model".
- **One decision per cook.** Ribs also let you set the pit; wings and tri-tip fix it to the method being
  taught. More knobs would mean more words per screen.
- **The guess is asked once per step.** Asking before every retry would test the idea harder and make
  retrying slower. Cheap retries won.
- **The guess itself is not saved.** Reload a cook step and it asks again. The opening guess and your
  cook choices are saved, because later steps need them.
- **The opening question is plain, and the answer says where it comes from.** It is asked before any
  vocabulary, so it uses none. The model has no rack-to-rack or weather variation; its three-hour spread
  comes from grill temperature and wrap, and the final step says so next to the numbers. Two earlier
  wordings failed: one implied two cooks followed an identical recipe, the other used terms the learner
  had not met.
- **The method is the professional consensus from research, not personal numbers.** Where sources
  disagree it picks the most-cited option and notes the other
  ([docs/research/method.md](docs/research/method.md)).
- **Progress lives in `localStorage`**, behind an interface a server-backed store can replace in one
  place (docs/ARCHITECTURE.md, "Adding Postgres later").

## Good to know

- The model ignores meat thickness, humidity, lid opening and wind. Times are estimates.
- Wing crispness is a simple rule (about 8 minutes of pit heat at 375°F or more): a teaching threshold,
  not a measurement.
- USDA figures were checked on Dec 18, 2026 against the live FSIS chart (last updated Apr 14, 2025):
  all poultry including wings 165°F; beef, pork, veal and lamb steaks, chops and roasts 145°F plus at
  least a 3-minute rest. Medium-rare tri-tip is below that, and the lesson says so.
- On a slow connection, a choice tapped before the page finishes loading can show as selected without
  registering (the native radio checks before React takes over). Not fixed; the tests wait for the page
  to be ready.
- The copy and the chart band say the stall is "around 150–170°F" (the sourced range); the model's
  band, tuned so cook times land near the sourced ones, runs 155–172°F, and the data table shows those.
- The slowest rib cook the lesson offers (225°F, no wrap) takes 5 h 49 min in the model, longer than
  the 3–5 hours the sources give for baby backs.
- [MISTAKES.md](MISTAKES.md) lists fixes that were tried and did not work, with what was measured.

**With more time:** a screen-reader pass and fixes from it; testing the lesson on real beginners, which
is the only way to know whether it teaches; a bend test the learner performs on the ribs; a sear you can
watch on the tri-tip.

## Tools and AI use

- Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4 (from Marker's
  starter), Vitest + Testing Library, Playwright + @axe-core/playwright. Animation is plain CSS. The
  illustrations are hand-authored SVG; there are no generated images.
- **AI:** built with Claude Code (Anthropic's coding agent). It did the research in `docs/research/`
  (with sources; unverified figures are tagged), the plan and architecture docs, the visual direction
  rounds, and wrote the code and tests, with me directing scope, reviewing and deciding.
- The design-direction mocks were made with the Impeccable design plugin for Claude Code.
- Independent reviews (two rounds: code, logic, accessibility, visual, completeness) and the second
  round of teaching features (guesses, the final step, Basics) were run as parallel Claude Code
  subagents, each confined to its own files, then integrated and checked against the full test suite on
  a production build. That round then got its own two independent reviews (code and architecture;
  logic and lesson facts), which found a quiz answer the model contradicted, the opening question's
  wording, and a print rule that leaked between pages; all were fixed.
