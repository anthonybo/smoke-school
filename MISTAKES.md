# Dead ends

Fixes that were tried and did **not** work, with what was measured. Check here before changing an area;
add an entry when a fix turns out not to hold. Successes and clean bug fixes do not belong here.

Each entry: what was changed, why it looked right, what actually happened, what was measured, and
whether the problem is solved.

## Phone layout blown out by the cook timeline — solved on the second attempt

- **Symptom:** at 390px wide the grill drew several times the screen width; the page was unusable.
- **Attempt 1 (did not fully work):** gave the step grids `grid-cols-[minmax(0,1fr)]` and the timeline's
  wrapper `min-w-0`. Looked right because the grid track was the thing growing. **Measured:** the grill
  came back to screen width, but the timeline still lost its hour labels and target lines at 390px: its
  SVG still measured 1000px.
- **Actual cause:** the timeline SVG is sized from a `ResizeObserver` with a 1000px starting width. Its
  `width="1000"` attribute set the *grid item's* min-content width (grid items default to
  `min-width: auto`), so the column wrapper stayed 1000px wide (clipped by the flyer) and the observer
  measured 1000px forever. Fixing the track didn't help because the item overflowed its track.
- **Fix:** `min-w-0` on every grid item in `CookStage`, and the SVG drawn at `width: 100%` (viewBox from the
  measured width) so it never sets a minimum. **Measured:** 320px page `scrollWidth` = 320; labels visible.

## Tri-tip step 3px taller than 1440x900 — solved on the second attempt

- **Attempt 1 (did nothing):** tightened the right column's gaps at xl (`xl:gap-5` in `CookStage`), assuming the
  tall decision column set the row height. **Measured:** scrollHeight stayed 903.
- **Actual cause:** measured each grid row: the columns ended at the same place on ribs and tri-tip; the
  difference was the text under the chart, where the sear + USDA lines wrapped to a second line.
- **Fix:** shortened those two lines to fit one line. **Measured:** scrollHeight 900 on every cook step.
- **Lesson:** measure which element sets the height before trimming spacing.

## Cook chart labels colliding on phones

- **Tried:** moved target labels to the left and put the NOW/PULLED tag right of the line, with the
  tri-tip "Sear + rest" label at the end of its tail, beside it. **Measured:** the label now sat under the
  PULLED tag at 320–768px (text bounding boxes overlapped).
- **Then:** the same label below the tail end. **Measured:** at 320px it ran into "Medium-rare ~132°F".
- **What worked:** short labels under 480px ("USDA 145°F", "Target 132°F", "STALL"), the tag on whichever
  side has room, the tail label below the tail. Overlap check: zero at 320, 390, 640, 768, 1024, 1280, 1440.
- **Trap:** bounding-box overlap checks miss clip-path: the torn done tabs measured fine while the tear cut
  the bottom of their names. Look at the screenshot too.

## "Start over" reset that didn't reset — solved on the second attempt

- **Attempt 1 (kept at first):** the quiz's Start over reset the provider, bumped a
  `generation` key so every step remounted, and saved `lastStep: "basics"`. Looked right and an e2e test
  passed. **A later review found:** the home page's own Start over was undone on returning to the lesson, and
  the home page kept a stale "Continue at Check".
- **Actual cause:** with Cache Components, Next 16 hides a route you leave (React `<Activity>`) instead of
  unmounting it. The hidden /learn provider kept its old progress and saved it back when shown again; the
  home page kept its old `step` state. Code everywhere assumed "leaving = unmount".
- **Fix:** a clear counter in `lib/progress/store.ts` that the provider checks before saving (it resets
  itself instead), and ResumePrompt setting `null` when there's nothing to resume.
- **Why the test passed anyway:** it checked the home page after a full `page.goto("/")`, which throws the
  hidden routes away. Tests for this must navigate client-side (`e2e/hidden-routes.spec.ts`).

## Ribs calibration that undersold the wrap — solved on the second attempt

- **Attempt 1 (kept at first):** τ 135, stall 150–170°F at 0.6, wrap at 165°F for up
  to 45 min, unwrap by 190°F. Tests passed (they bounded totals and stall length). **Measured in a later
  review:** at 250°F foil saved only 23 min over no wrap (research: 30–60+), and the foil came off after
  33 min (method: about 1 hour).
- **Actual cause:** the stall band started at 150°F but the wrap at 165°F, so most of the stall was over
  before the wrap; the 190°F unwrap cut the wrap short.
- **Fix:** τ 143, stall 155–172°F at 0.65, wrap up to 60 min, unwrap by 195°F; tests now bound the wrap's
  saving (30–60 min) and the wrap length (40–60 min).
- **Not reachable with this model:** "about 4 h at 250°F" together with 4–5 h at 225°F. Newton heating makes
  250°F ~28% faster than 225°F, more than the research's 15–25%. A grid search over τ, band, strength and
  wrap found no setting meeting both; method.md's 250°F estimate was changed to 3.5–4 h instead.

## 1280×800: step row below the fold — solved on the second attempt

- **Attempt 1 (did not fit ribs):** shrank the grill on short wide windows (`short-xl:max-w-[37rem]`).
  **Measured:** grill bottom 579→497, but ribs still 862px tall: the right column (bubble, wrap tiles,
  Start) became the taller one and set the row height.
- **Fix:** also trimmed that column's gap, tile and Start heights and the tab heights under `short-xl`.
  **Measured:** ribs tabs end at 790 (in an 800px window); wings and tri-tip fit exactly.
- **Lesson (again):** after trimming one column, re-measure which element sets the height.
- **What that fix broke (I caught it later, in a README screenshot):** on short laptop screens
  the grill kept its large negative top margin while being smaller, so the instruction strip covered the
  top 25px of Pip on all three cook steps (measured at 1280×800, 1280×720, 1366×768, 1440×860; not at
  1440×900 and up), and the pit keys overflowed their boxes by 5–6px. The fold was measured; what sat
  under the header was not looked at. **Fix:** grill 33.75rem with a smaller negative margin, 12px
  trimmed from the header's gaps, thinner pit keys. **Measured:** overlap 0 at all seven sizes, page
  height unchanged (800 at 1280×800), keys fit. An e2e test now checks Pip against the strip.

## Blank flyer between steps — solved on the fourth attempt

- **Symptom:** Wings → Ribs showed an empty orange flyer for a moment before the step appeared.
- **Cause:** the single `learn/[step]` route read `params` inside Suspense. With Partial Prefetching
  (Next 16), a route's prefetched App Shell excludes URL-param content, so the step was fetched on click
  and the Suspense fallback (an empty flyer) painted meanwhile.
- **Attempt 1 (partial):** `prefetch` on every step link (per-link prefetch). **Measured:** worked on
  desktop, where the links are on screen; on the phone they start below the fold, Next only prefetches
  visible links, and the blank still showed.
- **Attempt 2 (did nothing):** `router.prefetch()` for every step on arrival. **Measured:** it fetched
  only each route's `_tree` (the shell), not the param-dependent page segment.
- **Fix:** six static routes, no URL params; the shell is the whole step, so attempt 2 now covers it.
- **Test traps:** two versions of the e2e test passed on the broken route. On localhost the server answers
  in ~5ms, so the placeholder never paints; a request-count check passed too. The test needs 150ms of
  network latency (CDP) and must check rendered frames; it then fails on the old route (phone) and passes
  on the new one.
- **Also measured:** a page-wide `filter: drop-shadow` on the flyer cost ~110ms of repaint per step
  change (253–267ms vs 143ms); replaced with an equivalent box-shadow.

## Three things a review overturned — solved

- **Print rules keyed on `html:has(.keep-card)`.** Looked right: "a page that shows the card prints only
  the card". **What happened:** Next keeps a step you leave in the DOM, hidden, so after finishing the
  last step and following its own "Cook the ribs again" link, the ribs page still matched the rule and
  its print hid everything. **Measured:** on Ribs after that link, in print media, the `h1` and its
  ancestors computed `display: none`. **Fix:** `KeepCard` sets a class on `<html>` in a layout effect and
  removes it in cleanup (cleanup runs on hide); the rules key on the class. **Test trap:** the original
  print test used a full page load, which cannot show this; the new one arrives by a link. Same family as
  the hidden-route entries above: anything global that asks "is X in the DOM" is wrong here.
- **A stale dev server hid the fix.** After changing `globals.css` the first check still failed. The
  running `next dev` was serving the old stylesheet (4 matches for the old selector in the served CSS,
  0 for the new). Restarting it fixed it. Check what is served before doubting the change.
- **A quiz answer the model contradicted.** The wings question's "this works" option was "raise the grill
  to 425°F and pull at 175°F" for wings already at 165°F. **Measured:** that gives 0.5 minutes of hot
  pit; the lesson's own crisp-skin rule needs 8, so the simulator calls it rubbery. Written from the
  method's general idea without running the case. **Fix:** the question now changes the plan (hot after
  30 minutes), and `content/quiz.test.ts` holds each wings option against the simulator.
- **An opening question the model could not answer honestly.** "Two cooks, one 5-hour rib recipe: how far
  apart can they finish?" was answered with a 2 h 59 min spread that came from changing pit temperature
  and wrap, which one recipe fixes. **Measured:** wrap alone at one pit gives 28–53 minutes; same pit
  and wrap gives 0 (the model has no rack or weather variation). **Fix:** the question names what varies
  ("Same ribs. Two pit settings, two wraps."). That wording failed too when I read it cold: it used words the
  learner has not met yet, and ribs appear from nowhere on the first screen. Third wording: "The recipe
  says: smoke for 5 hours. How far off can that be?", with the last step saying what changed between the
  cooks. Check that a question's premise matches where its answer
  comes from before building the reveal.

## Basics: the page shook between words — solved on the third pass

- **Symptom:** opening "Internal" then "Stall" made the screen jump.
- **Fix 1 (partial):** the word card was 25px taller for the longer texts, and the grill is centred
  beside that column, so both it and the step row moved. All four texts now share one grid cell (only the
  open one visible), so the card is always as tall as the longest. **Measured:** card height constant,
  but the step row still moved 26px on the fourth word.
- **Fix 2 (partial):** the count line grew from "3 of 4 read." to "4 of 4 read. The guess is still open."
  and wrapped. The count is now only the count; what is left moved to Pip's line. **Measured:** fixed at
  1280 and 1440; at 1024 and 390 it still moved 27px, because Pip's new line wrapped to two lines.
- **Fix 3:** every Pip line on this step is short enough for one line at 390px. **Measured:** tab list
  and step row positions identical through the guess and all four words at 1280, 1440, 1024 and 390.
- **Lesson:** one symptom had three causes, each visible only after the one before was removed. Measure
  the whole sequence at every width after each change; an e2e test now does.
