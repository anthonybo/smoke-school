<h1 align="center">Smoke School</h1>

<p align="center">
  <strong>Cook to temperature, not time.</strong><br>
  A ten-minute interactive lesson on pellet-grill smoking: wings, ribs and tri-tip.
</p>

<p align="center">
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-151515?style=flat-square&logo=nextdotjs&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black">
  <img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind-4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white">
  <img alt="WCAG 2.1 AA" src="https://img.shields.io/badge/WCAG-2.1%20AA-2FB673?style=flat-square">
  <img alt="81 unit tests, 64 end-to-end tests on desktop and phone" src="https://img.shields.io/badge/tests-81%20unit%20%C2%B7%2064%20e2e%20%C3%97%202%20devices-FF8A3D?style=flat-square">
</p>

<p align="center">
  <img src="docs/screenshots/ribs-guess.jpg" alt="The ribs step: a drawn pellet grill on an orange flyer, the learner's plan folded to one line, and the question 'When will Pip read 200°F?' with three time options. Their guess is flagged on the cook timeline underneath." width="100%">
</p>

You run three cooks on a drawn pellet grill, guess what will happen before each one, and watch the guess
meet the curve. Wings, ribs and tri-tip finish at 56 minutes, three and a half hours and 70 minutes, and
none of them is ended by a clock. A take-home for Marker Learning's "Teach Me" brief
([docs/BRIEF.md](docs/BRIEF.md)).

## The lesson

| Step | You do | It teaches |
|---|---|---|
| 1 Basics | Make one opening guess, then open four words | Pit vs internal temperature, the stall, carryover |
| 2 Wings | Guess which plan gives crisp skin, then cook both | Same 175°F inside, different skin |
| 3 Ribs | Set the pit, pick a wrap, guess the finish time | The stall, and what a wrap does to it |
| 4 Tri-tip | Pick a pull temperature, guess where it ends | Carryover: pull about 20°F early |
| 5 Slice | Pick where to split it and which way to slice | Cut across the grain |
| 6 Check | Four calls to make, then your own cooks side by side | Transfer to new cases, and a card to keep |

Each result shows the figures that matter, your guess beside what happened, and the step's options side
by side with the method's pick marked.

<p align="center">
  <img src="docs/screenshots/ribs-result.jpg" alt="The ribs result: the cook curve with the stall shaded and the guess flagged, and a result card with three large figures, the guess beside the actual time, and the three wraps side by side with foil marked as the method's pick." width="100%">
</p>

<p align="center">
  <img src="docs/screenshots/phone-basics.jpg" alt="Basics on a phone: the opening guess comes first." width="31%">
  &nbsp;
  <img src="docs/screenshots/phone-guess.jpg" alt="Tri-tip on a phone at the guess stage." width="31%">
  &nbsp;
  <img src="docs/screenshots/phone-result.jpg" alt="Tri-tip result on a phone." width="31%">
</p>

The teaching choices (guess before each cook, feedback that gives the cause, fading guidance, a final
step that tests new cases) follow the research notes in
[docs/research/pedagogy-principles.md](docs/research/pedagogy-principles.md) and
[docs/research/online-learners.md](docs/research/online-learners.md). The lesson has not been tested on
learners.

## Run it

Node 22 (`.nvmrc`). No database, account or environment variables.

```bash
npm ci
npm run dev          # http://localhost:3000
npm run check        # lint, typecheck, unit tests, end-to-end tests
```

The build fetches two Google Fonts, so it needs network access. First end-to-end run on a new machine:
`npx playwright install chromium`.

## Accessibility

Target: WCAG 2.1 AA. Details by criterion are in [PRODUCT.md](PRODUCT.md).

- Native controls throughout: radios in fieldsets, a real tab list, a native modal dialog for the data
  drawer.
- One URL per step; the heading takes focus on arrival; one status region announces results.
- Charts have text equivalents: a summary sentence and a full data table.
- State is always a word as well as a shape or colour. Text contrast is 7:1 or better.
- Reduced motion is respected; the one looping animation has a pause button.
- No sideways scrolling down to 320px.
- axe passes on every page and key state, on desktop and phone; a keyboard-only test walks all six steps.

Not done: a manual screen-reader pass, and printing the card from Safari.

## How it works

- `src/lib/sim` is a small heat model with no React in it. A cook is computed in one call, then played
  back, so the animation can't change the result and tests can check the numbers.
- Guess options and every number on screen come from that model.
- Progress and the learner's choices are saved in `localStorage`; the final step re-simulates their cooks.
- Six static routes, prefetched, so moving between steps doesn't wait on the network.

More in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [DESIGN.md](DESIGN.md).

## Tradeoffs and limits

- **A simplified model, on purpose.** It shows the shapes honestly (the stall, carryover, the hot
  finish). It ignores thickness, humidity and wind, and is not a cooking timer.
- **One decision per cook**, to keep each screen short.
- **The guess is asked once per step**, so retrying stays cheap.
- **The method is the research consensus**, not personal numbers
  ([docs/research/method.md](docs/research/method.md)).
- **Known gaps:** the stall is described as 150–170°F while the tuned model uses 155–172°F; a choice
  tapped before the page finishes loading on a slow connection may not register.

**With more time:** a screen-reader pass, testing on real beginners, a bend test the learner performs on
the ribs, and a sear you can watch on the tri-tip. [MISTAKES.md](MISTAKES.md) lists fixes that were tried
and did not work.

## Tools and time

- **Built with** Next.js 16, React 19, TypeScript and Tailwind CSS 4 (Marker's starter), tested with
  Vitest and Playwright plus axe-core. Animation is plain CSS and the drawings are hand-written SVG.
- **AI:** I built this with Claude Code. It did the research, wrote the code and tests, and ran the
  reviews; I set the scope, tested every screen and made the decisions.
- **Time:** about 3–4 hours of my own time; the agent's research and reviews ran longer alongside.
