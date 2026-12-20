# Smoke School: architecture

How the app is put together, and why.

## Principles

1. **Pure core, thin UI.** The simulator and the feedback rules are plain functions with unit tests. The UI
   calls them and draws the result.
2. **One job per file.** Components render, `lib/` computes, `content/` holds the words.
3. **Dependencies point one way.** `lib/sim` imports nothing outside itself. `lib/progress` builds on it,
   `content` builds on `lib`, and `features` and `components` build on all of them. Nothing in `lib`
   imports `content` or `features`.
4. **Accessible by construction, to WCAG 2.1 AA.** Native elements first; the shared pieces (choice tiles,
   the status region, focus handling) are built accessible once and reused.
5. **No file over 500 lines**, enforced by ESLint `max-lines`.

## Layout

```
src/
├── app/                      routes and global styles
│   ├── page.tsx              home
│   ├── learn/layout.tsx      TutorialProvider; stays mounted across the six steps
│   ├── learn/<step>/page.tsx six static routes: basics, wings, ribs, tri-tip, slice, check
│   └── not-found.tsx
├── content/                  learner-facing words, one file per area
├── features/
│   ├── tutorial/             StepScreen, StepTabs, tutorial-context (progress, notes, announce)
│   ├── simulator/            CookStage, CookTimeline, GuessPanel, CookFeedback, CookData, playback hooks
│   └── steps/<step>/         one folder per step; registry.ts maps a step id to its component
├── components/
│   ├── illustrations/        PelletGrill, meats, Pip, Smoke (hand-written SVG)
│   └── ui/                   PictureChoice, ToggleChip, MotionToggle, Icons
└── lib/
    ├── steps.ts              the six step ids, in order
    ├── sim/                  model, cuts, plans, evaluate, guess, review (no React)
    ├── progress/             ProgressStore interface, localStorage store, Notes
    └── a11y/                 reduced-motion and element-width hooks
e2e/                          Playwright + axe specs
```

## How a cook works

1. The learner makes the step's decision (a heat plan, a wrap, a pull temperature).
2. `simulateCook(cut, plan)` in `lib/sim/model.ts` computes the whole cook at once: core temperature
   follows Newton's law of heating toward the pit temperature, slows inside a stall band for ribs, and
   gets a fixed carryover after the pull. It returns samples and events (stall, wrap, pull).
3. The first Start on a step asks for one guess instead of cooking. `use-predicted-cook` holds the plan,
   guess and result stages shared by the three cook steps; `lib/sim/guess.ts` builds the options from
   the same model.
4. `use-cook-playback` reveals the samples over four seconds (instantly under reduced motion). The
   animation never changes the result, so tests check the numbers directly.
5. `lib/sim/evaluate.ts` turns the result into feedback: a verdict, a sentence, a few figures, why, and
   what to try next. `CookFeedback` renders it and the step announces it.

## State

- **The URL says which step you are on.** Each step is its own prerendered page, all prefetched when the
  lesson opens, so moving between steps does not wait on the network. An unknown step is a 404.
- **`TutorialProvider` holds completion and `notes`** (the opening guess and the choices made on each cook)
  in a reducer, and saves them through `ProgressStore`. Steps read and write through `useTutorial()`.
- **Choices are saved, results are not.** The final step re-simulates the learner's cooks from `notes`;
  the model is deterministic, so the curves are the ones they saw. `cleanNotes` drops malformed values on
  load, so a damaged store cannot break a later step.
- **`ProgressStore` is async** and has one implementation, `localStorage`. A server-backed store could
  replace it in `getProgressStore()` without touching a component.
- **No hydration mismatch from storage:** the first render shows no saved state; it loads in an effect.

## Hidden steps

Next keeps a step you leave in the DOM, hidden, and shows it again when you return. Effects clean up on
hide and run again on show. Several things follow from that:

- A cook still running when its step is hidden is finished at once and saved, without an announcement.
- Starting over from the home page is noticed by the hidden lesson before it saves anything
  (`clearCount` in `lib/progress/store.ts`).
- Nothing global may depend on whether an element exists. The card's print rules key on a class that
  `KeepCard` sets on `<html>` while it is shown, not on `:has(.keep-card)`.
- The skip link's target lives once in `learn/layout.tsx`, and the result card takes its id from `useId`.

## Accessibility

| Need | Where it lives |
|------|----------------|
| Step position | `StepTabs` (`aria-current="step"`); the page title starts "Step N of 6" |
| Focus on step change | `StepScreen` focuses the step's heading on arrival, not on first load |
| Announcements | one status region in `TutorialProvider`, written through `announce()` |
| Choices | `PictureChoice`: native radios in a fieldset with a legend, in three sizes |
| Charts | drawn `aria-hidden`; `CookData` gives a summary sentence and a table in a modal drawer |
| Motion | `motion-safe:` animations; `MotionProvider` and `MotionToggle` pause the looping smoke |
| Skip link | `app/layout.tsx` |

The per-criterion table is in `PRODUCT.md`.

## Testing

| Layer | Tool | What |
|-------|------|------|
| Unit | Vitest | The model (heating, stall, wrap, carryover, cook times near the sourced ones), feedback rules, guess builders, the quiz's facts against the model, the progress store and reducer |
| Component | Testing Library | Basics (tabs, completion, the opening guess) and the tutorial provider |
| End to end | Playwright + axe-core | Every step on desktop Chrome and a Pixel 7, against a production build: a keyboard-only walk of all six steps, focus, hidden-step behaviour, layout that must not shift, and axe on each page and key state |

A new test must fail without the code it covers.
