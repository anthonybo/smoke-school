---
name: Smoke School
description: A fluorescent-orange cookout flyer pinned to cork, where you run three pellet-grill cooks and learn to cook to temperature, not time.
colors:
  flyer: "#ff8a3d"
  ink: "#151515"
  paper: "#f4f4f0"
  lcd: "#2fb673"
  cork: "#b5814c"
  cork-dark: "#8a5a2b"
typography:
  display:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(3.5rem, 11vw, 8rem)"
    fontWeight: 400
    lineHeight: 0.85
    letterSpacing: "0em"
  headline:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(2.4rem, 6vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0em"
  action:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 1.1
  title:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 1.2
  legend:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.33
  lead:
    fontFamily: "Libre Franklin, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.375
  body:
    fontFamily: "Libre Franklin, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.4
  label:
    fontFamily: "Libre Franklin, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 800
    lineHeight: 1.33
rounded:
  none: "0px"
  sm: "4px"
  lg: "8px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "20px"
  xl: "24px"
  2xl: "32px"
  sheet: "40px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.flyer}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    height: "72px"
    width: "100%"
  nav-next:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.flyer}"
    rounded: "{rounded.none}"
    padding: "8px 16px"
    height: "48px"
  nav-back:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "8px 16px"
    height: "48px"
  picture-tile:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "8px 4px"
    height: "128px"
  picture-tile-selected:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  tab-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.flyer}"
    rounded: "{rounded.none}"
    height: "96px"
  tab-upcoming:
    backgroundColor: "{colors.flyer}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "96px"
  tab-done:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "44px"
  paper-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "20px"
  pit-controller:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "8px"
  pit-key-selected:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: "40px"
  toner-tag:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.flyer}"
    rounded: "{rounded.none}"
    padding: "4px 12px"
---

# Design System: Smoke School

## Overview

**Creative North Star: "The Cookout Flyer"**

Every lesson is a photocopied neighbourhood cookout flyer: fluorescent copy-paper orange with toner speckle and a faint registration grid, pinned to cork a fraction off square, with tear-off tabs along the bottom edge for the six steps. Everything is printed in one ink. Black toner draws the grill, the meat, Pip and the cook curve; white copy-paper panels are pasted on wherever something has to be read; the only second colour on the sheet is the green of Pip's LCD face. It is loud, flat and hand-assembled, a collage rather than a course player, and it refuses the course-player furniture: no lesson sidebar, no card grid, no centred prose column under a progress bar.

The cook curve is the organizing line. A thin paper strip under the grill carries the dashed plan, the solid past curve, the labelled STALL band and the NOW marker, and every line on it has a word. Density is low and deliberate: one big drawing, one decision, one black action bar, about 35 words a screen. Motion is short and one-shot (a tile lifts, a tab grows, the curve draws, smoke drifts only while the grill is running) and all of it is instant under reduced motion.

Accessibility is part of the material, not laid over it. The palette was chosen around measured contrast, every state carries a word or a tick, and the collage collapses to one reading column whose order is the DOM order and the focus order.

**Key Characteristics:**
- One ink (#151515) on fluorescent orange; paper panels for reading; green only on Pip's LCD and the NOW dot.
- Anton condensed caps for anything announced; Libre Franklin 600-800 for anything read.
- Thick toner borders (3px panels, 4-5px controls), square corners, hard ink offsets for lift.
- Cork board, push pins, a 0.3deg tilt and torn tab stubs as the physical props.
- Halftone dots carry tone in the drawings and the STALL band, never under text.
- Every state labelled in words: "3 of 6 / You are here", ticked stubs, PLAN, NOW, PULLED, STALL, and the result tag ("Result", "Close", "Try again").

## Colors

One fluorescent sheet, one ink, one paper, one indicator green; contrast was measured before any role was assigned.

### Primary
- **Copy-Shop Fluorescent Orange** (flyer): the sheet itself, behind the header, the grill drawing and the tabs. Also the text colour on ink (the "Smoke School" label, the Start bar, the current tab, toner tags), where it measures 7.8:1. Inside drawings it fills the grill body, the meat and Pip's body.

### Tertiary
- **Probe LCD Green** (lcd): Pip's LCD face and the NOW dot on the cook curve, nothing else. Always outlined in 4px ink. Ink text on it measures 7.0:1.

### Neutral
- **Photocopy Toner Black** (ink): all line art, all text on orange and paper, every control border, the primary action bar, the current tab, the pit controller housing and the cook curve. 7.8:1 on orange, 16.6:1 on paper.
- **Copy Paper White** (paper): every surface that is read: instruction strip, Pip's bubble, picture tiles, the timeline strip, feedback, quiz questions, the data table, done-tab stubs. Also the text colour on ink inside the pit controller and the current tab's small labels.
- **Cork** (cork) and **Dark Cork** (cork-dark): the board behind the flyer only, as a speckled dot texture (with two decorative speckle tones, #d3a36c and #7a4c22, inside the same background). Never behind text.

### Named Rules
**The One Ink Rule.** Text and boundaries are ink on orange (7.8:1), ink on paper (16.6:1), ink on green (7.0:1), or orange/paper on ink. There is no fifth pairing.

**The No Orange Words On Paper Rule.** Orange on paper is 2.13:1. It is banned for text, for control edges and for focus rings. Orange appears on paper only as fill inside a toner-outlined drawing.

**The Green Is Pip's Rule.** Green exists for Pip's readout and the live NOW point. Green against orange is 1.11:1, so green is never a boundary and never touches orange without an ink outline between them.

**The Word Not Colour Rule.** No state is carried by colour or shape alone. Selected tiles get a tick, the current tab says "here", done tabs say "(done)" and carry a tick, feedback carries a stamp word.

## Typography

**Display Font:** Anton (with Arial Narrow, sans-serif), single weight 400, loaded as `--font-anton`.
**Body Font:** Libre Franklin (with system-ui, sans-serif), used at 600, 700 and 800, loaded as `--font-franklin`.

**Character:** Anton is the flyer's headline type, condensed poster caps that read from across the yard; Libre Franklin is the sturdy grotesque underneath, set heavy (600 base, 800 for emphasis) so it holds up against fluorescent orange and toner speckle.

### Hierarchy
- **Display** (Anton 400, clamp(3.5rem, 11vw, 8rem), 0.9, uppercase): the landing page wordmark only: SMOKE in ink on the flyer, SCHOOL in ink on a paper strip tilted -2.5deg with a toner lift (`.wordmark` in globals.css). No smoke on the title: the grill's chimney carries it. Under it, the home column is one paper sheet (tagline in Anton plus the intro), one black Start link with the paper action offset, and quiet underlined "Continue at …" / "Start over" links: one box, one black.
- **Headline** (Anton 400, clamp(2.4rem, 6vw, 4.5rem), 0.95, uppercase, balanced): each step's h1, 72px at 1440 wide.
- **Action** (Anton 400, 2.25rem, uppercase): the Start bar and the landing Start link. The largest type after the headline, because it is the one thing to do.
- **Title** (Anton 400, 1.875rem, uppercase): section h2s, feedback verdicts, the quiz summary; the current tab's step name at 1.875rem too.
- **Legend** (Anton 400, 1.5rem, uppercase): decision legends ("Wrap at the stall"), basics term buttons, tab names, nav links.
- **Lead** (Franklin 800, 1.25rem, 1.375): Pip's speech, the instruction strip, quiz prompts.
- **Body** (Franklin 600, 1rem, 1.4): everything else read; 800 weight for `dt` labels and tile captions (0.95rem).
- **Label** (Franklin 800, 0.75rem): the "Hide guide" switch, tab numbers, "3 of 6", the PIT readout tag. Timeline annotations are Franklin 800 at 11-12px inside the SVG, and Anton 13-15px for tags and the STALL label.

### Named Rules
**The Caps Are Announcements Rule.** Anton is always uppercase and always short: titles, legends, actions, tab names, stamps. Sentences are never set in Anton.

**The Heavy Body Rule.** Body text is never lighter than 600. Fine type on fluorescent speckle disappears.

## Layout

The page is one flyer sheet, max 1440px wide, centred on the cork with 8px side margins on phones and 24px from 640px up. The sheet is padded 16px on phones and 40px from 640px up, tilted -0.3deg from 1024px up, and carries a 48px registration grid in its background that the collage aligns to.

Each sheet stacks: header (brand label, h1, instruction strip), the step body, then the tear-off tab strip as a dashed-ruled band attached to the sheet's bottom edge.

Cook steps use a two-column grid from 1024px: the grill column at 1.75fr (capped at 46rem) and a side column at minmax(20rem, 1fr), 32px column gap and 20px row gap. The side column holds Pip's bubble, the decision tiles and the Start bar, 24px apart, with Start at the bottom. The timeline strip, its summary sentence and the data disclosure span both columns below. From 1280px the grill column pulls up 160px and the side column 112px so both sit under the header, and the HTML pit controller is positioned absolutely over the drawn hopper; below 1280px the controller is a full-width bar under the grill. At 1440x900 the entire cook step, tabs included, fits in the first viewport.

Non-cook steps (basics, slice, check) use the same pattern at 1.5fr / minmax(20rem, 1fr) with 32px gaps.

Below 1024px everything is one column in DOM order: title, grill, controller, Pip, decision, Start, timeline, tabs. Below 1280px the step nav stacks in three rows, in DOM order: Back (left-aligned), the six tabs as a 6-up grid, then Next (right-aligned). From 1280px Back and Next flank the tabs in one row (at 768px one row left each tab 51px and the labels spilled). On wide but short windows (1280px+ wide, 860px or less tall, the `short-xl` variant) the cook step trims its grill, tiles, Start button and tabs so the step row stays on screen.

Spacing comes from a 4px base: 4px inside tab and key rows, 8-12px between tiles, 20-24px between side-column blocks, 32px between columns.

### Named Rules
**The Reading Order Is The Layout Rule.** The wide collage is the stacked phone order rearranged by grid placement only. Never reorder with CSS `order` in a way that diverges from DOM order for interactive content.

**The Reflow Rule.** At 320 CSS px nothing scrolls sideways: the grill SVG scales, tile rows share the width with minmax(0, 1fr), the data table scrolls inside its own focusable region.

## Elevation & Depth

Depth is physical and photocopied: a soft brown cast shadow lifts the whole flyer off the cork, push pins hold it, and everything on the sheet is flat except what is lifted. Lift is a hard ink offset with no blur, the way a misregistered second pass of toner looks.

### Shadow Vocabulary
- **Sheet cast** (`box-shadow: 0 10px 14px rgba(40,20,0,0.45)`): the flyer sheet on the cork. The only soft shadow in the system. A box-shadow, not a `filter: drop-shadow`: on a page-sized element the filter cost ~110ms of repaint on every step change (measured).
- **Toner lift** (`box-shadow: 6px 6px 0 #151515`): paper surfaces that are active or speaking: the selected picture tile, the open basics term, Pip's bubble, the feedback card, the quiz summary.
- **Nav offset** (`box-shadow: 5px 5px 0 #151515`): Back and Next links.
- **Action offset** (`box-shadow: 7px 7px 0 #f4f4f0`): the black Start bar, offset in paper so it reads on orange; pressed it travels 4px into a 3px offset.
- **Push pin** (`inset -4px -4px 0 #000, inset 4px 4px 0 #444, 3px 5px 4px rgb(0 0 0 / 0.35)`): the two pins at the sheet's top corners.

### Named Rules
**The Flat Until Lifted Rule.** Paper on the sheet is flat. A toner offset means "this is chosen, open, speaking or the thing to press". Never add an offset to a passive container.

## Shapes

Square-cornered paper cut-outs with thick toner borders: 3px on panels, 4px on nav links and secondary actions, 5px on a selected tile, 2px on quiz options and dashed tab dividers. The only rounding belongs to the grill hardware: the pit controller housing (8px), its keys and readout (4px), and fully round pins, tick badges and the guide switch. Done tabs are clipped to a torn edge (a 15-point zigzag polygon), and the instruction strip, result stamp and sheet each sit a fraction off square (-0.6deg, -2deg, -0.3deg).

### Named Rules
**The Cut Paper Rule.** Paper is square. Radius means a physical object on the grill, never a card.

**The Torn Stub Rule.** A finished step keeps a torn stub with a tick; it is never hidden or greyed out.

## Components

### Buttons
Heavy, inked, physical.
- **Primary (Start the cook):** full-width ink bar, 72px tall, orange Anton 2.25rem caps with a play glyph drawn in the same ink stroke, paper action offset. Press: translates 4px with the offset shrinking to 3px over 150ms on the paper ease. Running: "Cooking…" with a wait cursor; done: "Cook it again".
- **Secondary:** 48px min-height, 4px ink border, square, ink text on paper or flyer ("Cook the ribs again", "Pick up at…").
- **Text action:** Franklin 800 with a 4px-offset underline ("Show the numbers", "Start over"), minimum 24px tall.
- **Focus:** a 3px ink outline offset 3px with a 7px paper halo, visible on orange, paper and ink. Inside the ink pit controller the ring is 3px paper.

### Picture Tiles (decision choice)
Native radios in a fieldset, legend in Anton 1.5rem, drawn as paper tiles with a 3px ink border, 128px tall, a toner drawing over a Franklin 800 caption. Selected: border thickens to 5px, the tile moves up-left 2px and takes the toner lift, and an ink tick badge (32px, orange tick) sits on the top-right corner. Transform over 200ms on the paper ease. Disabled during a cook at 70% opacity. The accessible name begins with the caption.

### Tear-off Tabs (step navigation)
A `nav` with an ordered list of six links on the flyer, separated by 2px dashed ink rules under a 3px dashed top rule. Current: solid ink, orange Anton name, paper "3 of 6" above and an up-arrow "You are here" below (just "here" on phones), `aria-current="step"`, 96px tall (80px below 1280px or on short windows). Upcoming: dashed borders, number above an Anton name. Done: torn paper stub, 44px tall from 1280px (64px below it, tick above the name so the torn edge never cuts the word), tick badge plus short name and a hidden "(done)"; the tear is clipped on an inner span so the link's focus ring shows. Height changes over 300ms. Back and Next are named for their destination, with nav offsets; Next is ink with orange text, Back is paper with ink text.

### Paper Panels
Pip's bubble, feedback, quiz questions, the timeline strip, the data table: paper with a 3px ink border, square, padded 16-20px. Pip's bubble adds an ink pointer triangle toward the grill on wide screens and the "Hide guide" switch in its corner; hidden, it drops the paper and keeps the words.

### Result Card
Built to be read at a glance, top to bottom. A stamp (an ink rectangle with orange Anton caps rotated -2deg across the top edge) carries the tone word ("Result", "Close", "Try again"): an outcome, not a score. Then an Anton verdict, one bold sentence, and a row of figure tiles: Anton numbers over small-caps labels in 3px ink boxes, the first tile (the outcome) filled flyer orange. Below, two columns: "Your guess" as a dashed tile (what was guessed) beside a solid ink tile with the actual figure in orange, then the cause in one sentence; and "Which way is best?", a ruled list of the step's options where the current cook's row is orange, the method's pick carries an ink tag with a tick, and options not yet cooked say so. A dashed rule, then "Why" and "Try next" with Anton labels, and the way on. Emphasis is weight, size and the orange fill; orange is never text on paper.

### Numbers Drawer
"Show the numbers" opens a native modal dialog as a drawer: from the right, 30rem wide and full height, from 640px; up from the bottom at up to 80% of the screen on a phone. Paper with a 3px ink border, an Anton title, an ink Close button (44px), the one-sentence summary, then the table with a sticky ink header. Rows where something happened (stall, wrap, pull) are orange and bold. The page behind dims to ink at 60%. Slides in over 220ms on the paper ease; no motion under reduced motion.

### Guess Panel (before a first cook)
Takes the decision's place in the right column so the step is no taller than before. Top: a paper strip, 44px, with "Your plan" in Anton and the choice in Franklin 800, and a "Change" control divided off by a 3px ink rule. Under it one fieldset: the question as an Anton legend, three compact paper tiles (56px min) with centred words and an optional second line for the number. The Start button reads "Cook it". The guess then appears on the timeline as a "Your guess" toner tag (a flag on the time axis for ribs, a tick at the guessed temperature for tri-tip), and the result card opens with a "Your guess" block above a dashed rule.

### Word Tabs (Basics)
Four tabs in two labelled pairs ("Two temperatures", "Two surprises") over one paper card. Selected tab: solid ink with orange Anton; read tabs carry a tick. The card holds an Anton heading, two or three lines, and one small toner drawing.

### Final Step Blocks
Question cards: paper, an Anton number and an ink cut tag ("Ribs", "New cut: pork shoulder"), radio rows with a 2px border (4px when chosen), and the chosen option's explanation indented under it behind a 3px ink rule. "Back to your first guess": one large Anton figure beside three horizontal bars (fastest, yours outlined, slowest). "Three cooks": three rows on one shared time axis, each with an Anton time and ending temperature and a "Your cook" or "The lesson's plan" tag (the plan drawn dashed). The card to keep: three ruled columns, small-caps row labels, and a blank "Next cook" line; printed alone, black on white.

### Pit Controller
The grill's own controller as real radios: an ink housing (8px radius) with a paper PIT readout in Anton and a row of paper-outlined keys (4px radius, 40px min target), the selected key filled paper. At 1280px and up it sits absolutely over the drawn hopper in one row; below that it is a full-width bar under the grill. When the plan fixes the temperature it becomes a single readout line.

### Cook Timeline
A paper strip, 122px tall, drawn entirely in ink. Line vocabulary: plan forecast dashed (4px, 10/8 dash) with a PLAN tag; the run as a solid 6px round-joined curve; the previous run dotted (3px, 2/6) labelled "Last cook"; carryover dotted with its own label; named temperature marks dashed thin (1.5px, 3/5) whose labels are the only axis labels; the STALL band as halftone dots at 40% with an Anton label at its left end; a 3px NOW rule with a NOW/PULLED toner tag and a green dot in a 4px ink ring. "Simplified model" is always printed on the strip. The chart is hidden from assistive tech and paired with a summary sentence and a real table behind "Show the numbers".

### Drawings (grill, meats, Pip, smoke)
Toner line art in ink at 3-12px strokes, flyer orange and paper fills, halftone dot patterns for tone. Smoke is eight toner curls rising from the chimney in a staggered loop (rise, sway, spread, fade): faint 3.5px strokes on a 6.6s cycle when idle, 5px on a 3.3s cycle while cooking; drawn still under reduced motion, stopped by the round pause button in the drawing's corner. Pip is a probe-thermometer unit standing on the pellet hopper lid (screen face, temperature readout, buttons, two plugs in his side); his probe wires are paper with an ink outline and sag over the front lip into the meat. His motion is all one-shot: two blinks on arrival, a hop when his mood changes, and a cheer when the learner gets something right (a double jump with a tilt each way, both arms up, and a burst of short toner marks that fly off and fade, 900ms). On the steps with no grill on screen (slicing, the last step) he looks over the top-left corner of his speech bubble and cheers there. Under reduced motion he stands still with his arms up and a smile. In the stall he sweats. A cook step opens on an empty, preheating grate with his probes coiled on the hopper and a "--°F" readout; "Start the cook" drops the meat on (450ms) and the probes go in with it. Callouts appear once with a 400-600ms scale-in. All drawings are decorative; captions and labels carry their meaning.

## Do's and Don'ts

### Do:
- **Do** set every word in ink on orange, ink on paper, ink on green, or orange/paper on ink, and nothing else.
- **Do** paste reading surfaces on as paper with a 3px ink border and square corners.
- **Do** give every state a word or a tick: "here", "(done)", PLAN, NOW, PULLED, STALL, the stamp word.
- **Do** label every line on the cook curve; the marks are the axis.
- **Do** use the toner offset only for what is chosen, open, speaking or the primary action.
- **Do** keep motion one-shot, transform/opacity, on the paper ease (cubic-bezier(0.16, 1, 0.3, 1)), and instant under reduced motion. The only repeating motion is the chimney smoke, which the round pause button in the grill picture's corner stops (WCAG 2.2.2). That switch is the grill picture's own control, like a background video's: a 40px round ink button with a paper rim in the drawing's bottom-right corner, showing pause while the smoke plays and play while it is paused. It appears only where something loops (every grill). Named "Pause smoke", state in aria-pressed.
- **Do** keep targets at 40px or more for controls (48px for nav and secondary actions), never under 24px.
- **Do** make wide layouts by placing the stacked phone order on a grid, so reading, DOM and focus order agree.

### Don't:
- **Don't** set orange text or orange control edges on paper (2.13:1).
- **Don't** use green as a boundary against orange (1.11:1) or for anything but Pip's LCD and the NOW point.
- **Don't** put halftone, speckle or the cork texture under text.
- **Don't** round paper panels or tiles; radius belongs to grill hardware.
- **Don't** build a lesson sidebar, a card grid, or a centred prose column with a progress bar on top.
- **Don't** put a small label above a heading; position lives in the current tab ("3 of 6").
- **Don't** set sentences in Anton or body text lighter than 600.
- **Don't** use hover tooltips for hints; use click disclosures.
- **Don't** draw unlabelled scale numbers on a chart or carry a series by colour.
