# Guide character for Smoke School: what the evidence says

Research for an original on-screen guide (pedagogical agent) in a 6-step, text-only (no voice), interactive
tutorial: pellet-grill beginners, party wings / ribs / tri-tip, a cook simulator, core lesson **cook to
temperature, not time**. Judged on learning experience, interaction, usability and accessibility.

How to read this file:
- Numbers are quoted only where a source I read (or, marked, a search snippet) gave them. Where a number
  could not be found it says so; none are estimated.
- **[read]** = I read the source page or PDF text. **[snippet]** = only a search-result summary; verify
  before quoting it to anyone. **[inference]** = my reasoning from the sources, not a finding.
- "Mixed" and "contested" are marked where they apply.

---

## 0. The short version

1. On average, adding an on-screen agent helps learning a **little** (g ≈ 0.20 across meta-analyses).
   What it looks like matters less than **what it does**. A static picture of a character does almost
   nothing (image principle d = 0.19). Gestures that **point at the thing being explained** are the part
   with the clearest evidence.
2. So an agent only earns its place in Smoke School if it is the **feedback and signalling device**: it
   delivers the what/why/next feedback and points at the chart line or control the feedback is about.
   As decoration it would be a seductive detail, which the project's own coherence checklist already
   bans.
3. Text, not voice, suits this app. One meta-analysis found text-speaking agents beat narrating ones,
   and the app is already text-first.
4. Use flat 2D, low detail and few poses. 2D agents beat 3D (g = 0.38 vs 0.11).
5. Speak only on feedback, on hint requests and at short step intros. Never interrupt input. Always let
   the learner hide it. Clippy and Horvitz's mixed-initiative principles are the cautionary tale.
6. Accessibility: the bubble *is* the existing feedback text (one live region, no second announcement).
   The art is `aria-hidden`. Expression is never the only signal. Nothing loops for more than 5 seconds
   (WCAG 2.2.2). Reduced motion swaps poses without movement.
7. **Recommendation:** a probe-thermometer character (working name **"Pip"**, a wired leave-in probe with
   a small readout for a face). It is the instrument the lesson is about, its body is a natural pointer,
   and it can only "speak" in temperatures. Design it so it does not resemble USDA's **Thermy**.

---

## 1. Evidence

### 1.1 Mayer's social-cue principles (from Mayer's own summary, table values "Based on Mayer (2021)") [read]

| Principle | What it says | Tests positive | Median d | Boundary conditions Mayer names |
|---|---|---|---|---|
| **Personalization** | Conversational style ("your lungs") beats formal ("the lungs") | 13 of 15 | **1.00** | May not apply for experienced learners or long lessons |
| **Voice** | Appealing human voice beats machine voice | 6 of 7 | **0.74** | May not apply with negative social cues such as low embodiment |
| **Embodiment** | Agents with human-like gesture, movement, eye contact, facial expression beat static agents | 16 of 17 | **0.58** | May not apply with a machine voice |
| **Image** | "People do not necessarily learn more deeply" with the speaker's image on screen | 4 of 7 (3 negative) | **0.19** | Applies to *low-embodiment* (non-moving) agents |
| Signaling (for comparison) | Highlight essential material; visual signaling = arrows, flashing, spotlighting, **pointing** | 26 of 28 (visual: 11 of 12) | 0.70 (visual 0.71) | Strongest when the learner might otherwise be overwhelmed |
| Coherence (for comparison) | Exclude extraneous material | 18 of 19 | 0.86 | — |
| Spatial contiguity | Put words next to the part of the graphic they describe | 9 of 9 | 0.82 | — |

Mayer's benchmark (after Hattie): d > 0.40 is "educationally important". The image principle falls below
it, and the others clear it.

Other points from the same chapter:
- Mayer quotes Schroeder & Adesope (2014, p. 247): **"voice may be critical, whereas the image of the agent
  is not."**
- He cites Davis (2018) for "students learn better from multimedia lessons when onscreen agents use
  **pointing gestures**."
- Mayer, Dow & Mayer (2003): adding an onscreen character's image to a narrated animation gave d = 0.19.

**Mixed:** Mayer's median d values differ between editions. Search snippets give personalization as
0.74, 0.79, 1.00 or 1.11, and embodiment as 0.36 or 0.58 [snippet]. Use the table above, which comes
from the one source I read, and cite the source. Note that these medians come from Mayer's own lab
experiments, mostly short, system-paced lessons with university students. Independent meta-analyses
(below) find smaller effects for agents.

### 1.2 The persona effect (Lester et al., CHI 1997) [read]

- 100 middle schoolers (96 analysed) used Design-A-Plant with **Herman the Bug** in five versions, from
  "Muted" to "Fully Expressive".
- **Learning:** pre to post gains were significant, and gain size differed by version (F(4,96) = 3.01,
  p < .05). The versions that gave principle-based advice gained most. The Muted and task-specific-only
  versions were "less effective".
- **Perception:** students rated even the Muted agent positively. That is the "persona effect".
  The top-rated item (mean 4.6/5) was **help when students made errors**.
- **Limits (important):** there was **no agent-less control**, so the study cannot show that an agent
  beats no agent. Even the Muted version still greeted and encouraged students. It was one age group
  and one domain, and the perception measures were self-reported.

Takeaway: the persona effect is evidence that a lifelike agent is *liked*. It is not evidence that a
character improves learning. What did vary with learning was the **content of the advice**. Learners
valued the agent most when it helped after errors.

### 1.3 Meta-analyses and reviews

| Source | Scope | Result | Status |
|---|---|---|---|
| **Schroeder, Adesope & Gilbert (2013)**, J. Educ. Computing Research 49(1) | 43 studies, 3,088 participants | "Small but significant" effect on learning. **K-12 benefited more than post-secondary.** **Agents that communicated with on-screen text beat agents that used narration.** | [read] abstract. The overall g was **not** in the abstract. A search claim of "g = 0.19" could not be confirmed, so it is not used here. |
| **Schroeder & Adesope (2014)**, JRTE 46(3), systematic review | 99 outcome measures | Learners may *prefer* agents to no-agent controls. The agent's image "may not be necessary" for affective benefits. Motivational benefits only "for some populations under certain conditions". "Unclear whether pedagogical agents impose extraneous cognitive load." | [read] abstract |
| **Castro-Alonso, Wong, Adesope & Paas (2021)**, Educ. Psych. Review | 32 effect sizes, N = 2,104 | Overall **g+ = 0.20** (small). **2D agents g+ = 0.38 vs 3D g+ = 0.11.** Nonverbal communication, motion and voice **mostly did not moderate** effectiveness. "Students may learn similarly from different types of agents." | [read] abstract page |
| **Davis (2018)**, Educ. Research Review 24 | 20 experiments, 3,841 participants, agent gesturing | Near transfer **g = 0.39**. Small reduction in load for humanoid agents, small increase for "character" agents. All agents used deictic (pointing) gestures. | [snippet] |
| **Li, Wang, Ding, Zhang & Wang (2025)**, Frontiers in Psychology | 24 studies, 37 effects, agents and cognitive load | Overall **g = −0.053** (agents barely reduced load). Cartoon g = −0.122 (k = 18), human-like g = 0.028, real human g = −0.014, but the **between-group test was not significant** (Q = 3.233, p = 0.199). Gesture and voice did not significantly moderate. System-paced (g = 0.032) and explanatory-role agents (g = 0.011) leaned toward *adding* load (n.s.). | [read]. The paper is internally inconsistent: the abstract calls the appearance effect significant, the test says not. |
| **Brom, Stárková & D'Mello (2018)**, Educ. Research Review, emotional design | 33 samples, N = 2,924; **anthropomorphic faces on content graphics** and pleasant colours | Retention **d+ = 0.387**, comprehension **0.317**, transfer **0.327**. Intrinsic motivation 0.255, liking 0.109, positive affect 0.113 (marginal). Perceived difficulty **−0.208**. Perceived effort and perceived learning n.s. Mostly self-paced lessons of about 30 minutes or less. | [read] author manuscript |
| **Li, Wang & Mayer (2023)**, Learning and Instruction 84 | 2 experiments, neural transmission lesson | An agent that **looked at and pointed to** the relevant part of the graphic led to more fixations there and better retention and transfer. In Exp. 2, **pointing alone** improved retention and fixations, and **gaze direction alone did not**. Social cues alone (eye contact) did not improve learning. | [snippet] plus a secondary summary [read]. No effect sizes seen. |
| **Wang, Li, Mayer & Liu (2018)**, J. Educ. Psych. | gesturing agent | Cited by Li et al. (2019) as showing that adding a gesturing agent improves learning from an online lesson | [snippet], secondhand |
| **Wang et al. (2023)**, affective pedagogical agents | — | Cited by a 2025 paper as finding that affective agents improve intrinsic motivation | [snippet], secondhand. I could not identify or read the original. |
| **Dai et al. (2024)**, Educ. Psych. Review | 22 studies, 49 effects, AI-powered virtual agents in simulations | g = 0.43 | [snippet]. These are conversational AI agents, a different kind of agent from ours. |
| **Heidig & Clarebout (2011)**, Educ. Research Review 6(1) | Review 2002–2010 | Agent studies generally showed no significant learning differences. Only 2 of 15 controlled studies measured motivation. Proposes the PACU design model. | [snippet], secondhand |
| **Baylor & Kim (2005)**, IJAIED 15(1) | Expert / Motivator / Mentor roles | Expert gave more information acquisition, Motivator more self-efficacy, Mentor (expert plus motivator) the best overall | [snippet] |

**What is contested:**
- **Does embodiment (gesture and motion) matter?** Mayer's lab finds yes (median d = 0.58), and so does
  Davis (g = 0.39 for pointing agents). Castro-Alonso et al. found that motion and nonverbal behaviour
  *mostly did not moderate* effects. A reconciliation (my inference): what helps is a **specific
  deictic gesture at the relevant content** (Li et al. 2023), not general liveliness. Generic idle
  motion has no support.
- **Voice:** voice principle d = 0.74 (Mayer), but text beat narration for agents (Schroeder 2013), and
  voice did not moderate effects (Castro-Alonso 2021). For a text-only app, the text finding is the
  relevant one, and it is reassuring.
- **Cognitive load:** close to zero either way (Li 2025). "Unclear" (Schroeder & Adesope 2014).
- **Adults:** benefits were larger for K-12 (Schroeder 2013). Our learners are adults, so expect a small
  benefit at best from the character itself. The feedback it carries is what does the teaching.

### 1.4 What hurts

- **Seductive details:** interesting but irrelevant material lowers learning. Mayer's coherence
  principle is d = 0.86 (18 of 19) [read]. Sundararajan & Adesope (2020) meta-analysed 58 studies and
  more than 7,500 students: learners shown seductive details scored lower. The effect was larger on
  paper than on screen [snippet; no g found]. Rey (2012): stronger when study time is limited [snippet].
  **Mixed:** a 2021 critique ("Inconsistent seduction", PMC8442593) argues the effect is confounded in
  many studies [snippet]. The direction is well supported; the size is debated.
  - *For us:* jokes, BBQ trivia, idle fidgets, a bouncing mascot or a typewriter text effect are all
    candidate seductive details.
- **A static image of the speaker:** image principle d = 0.19 with 3 of 7 tests negative. Mayer:
  "Having a static image may cause distraction that detracts from any social benefits" [read].
- **3D and realism:** 3D agents g+ = 0.11 vs 2D 0.38 (Castro-Alonso). The authors tie this to coherence
  and redundancy, and also tested uncanny-valley predictions [read].
- **Split attention:** if the bubble is far from the chart it talks about, the learner has to look back
  and forth. Spatial contiguity is d = 0.82 [read].
- **System pacing and lecture-style agents** leaned toward more load (Li 2025, n.s.) [read].
- **Unrequested interruptions** (Clippy, section 2.6).

---

## 2. Design guidance: an agent in a text tutorial without voice

### 2.1 What the guide is *for* (decide this first)

The agent does exactly three jobs, each backed by evidence:
1. **Carry feedback** (what happened / why / what next), the job Herman's learners valued most (help
   after errors, 4.6/5) and the one the project already specifies (Shute-style, no praise).
2. **Signal**: point at the chart line, readout or control the sentence is about (visual signaling
   d = 0.71; pointing in Li et al. 2023).
3. **Personalize**: speak in conversational second person (personalization d = 1.00).

Anything else (greeting, chatter, mascot moments) is decoration. Cut it.

**Voice clash to resolve [inference]:** PRODUCT.md sets the app's voice as the author's first person
("On my Traeger I run ribs at 250°F"). If a character also speaks in first person there are two "I"s.
Options:
- (a) The lesson prose stays the author's voice. The guide speaks only in feedback and hints, in second
  person ("You pulled at 180°F…"). When it says "I", it means "I'm the probe; I read 180°F". **Recommended.**
- (b) The guide *is* the author's stand-in (the human-pitmaster concept, section 6).

### 2.2 Where it sits

- **Desktop:** docked in a **fixed spot beside the simulator and chart**, with the bubble right next to
  the area it discusses (spatial contiguity d = 0.82). The same place on every step (COGA: consistent
  placement; "controls consistently positioned on the screen where I expect them to be").
- **Phone:** do not float it over the chart or controls. Put a small avatar (about 40–56px) at the start
  of the feedback panel, inline in the flow directly under the simulator. **[inference]** A sticky
  bottom sheet would cover controls on short screens.
- Never on top of content. Never moving across the page to "walk" to a target: point from the dock.
- The bubble must be visually distinct from lesson content (COGA 3.7.2: "help and main content…
  clearly differentiated").

### 2.3 When it speaks, and when it stays quiet

| Speak | Stay quiet |
|---|---|
| After each attempt: the feedback (what/why/next) | While the learner is dragging a slider or typing |
| When the learner presses **Hint** (progressive hints that stop short of the answer, per the tutorial design notes) | During reading-only parts of a step |
| One short line at step start, *only* if it orients ("Watch the orange line, that's the meat") | While the sim runs, except at **teaching milestones** (stall starts, pull temp reached), and only on the steps that teach them |
| On a meaningful sim milestone in the step that teaches it | After a correct answer when there is nothing to add beyond why it worked |
| | Never auto-opens hints, never repeats a line the learner already saw, never times out to nag |

Herman's "Muted" and "task-specific-only" versions were the less effective ones. **Principle-based**
advice (the why) is what moved learning [read]. So every line carries a *why*, not just a verdict.

### 2.4 Line length and form [inference, supported by COGA "Keep Text Succinct" and segmenting d = 0.67]

- **1–3 sentences, about 12–35 words.** One idea per bubble. If it needs a fourth sentence, it belongs
  in the lesson body.
- Lead with a verification word: **"Not quite."**, **"That works."**, **"Close."** Then *what happened*
  with the number, *why*, and *next*.
- Example: **Not quite.** You pulled at 180°F. Rib collagen keeps breaking down until about 195–205°F,
  so these will be chewy. Leave them in and try the bend test.
- Numbers always in text. "°F" is always written out with the value.
- No typewriter or letter-by-letter reveal. It delays reading, is a seductive detail and confuses
  screen readers. The text appears whole.

### 2.5 Pointing at the chart and controls

- The character performs a **deictic gesture toward the target** (probe tip or arm aimed left/up/down
  from the dock), **and** the target gets a **highlight**: a ring or soft spotlight on the control, or a
  marker on the chart line or point. The highlight does the real signalling. The gesture links the
  sentence to it.
- The bubble text **names the target in words** ("the orange line", "the Pit temp slider", "the 203°F
  point"), so the reference works without vision and with the guide hidden.
- **Do not move focus** to the target unprompted. Optionally add a "Show me" button in the bubble that
  scrolls the target into view and focuses it. That is user-initiated, so it is fine.
- Hold the highlight until the next learner action, not on a timer (WCAG 2.2.1 timing; COGA memory).
- Do not draw a long animated connector line across the layout. It reads as decoration and breaks on
  reflow [inference].

### 2.6 Tone

- Conversational and second person ("your ribs", "you pulled") for personalization.
- Encouraging through **specifics**, not praise. The tutorial design notes record Shute's "use praise
  sparingly, if at all". A *pleased* pose is fine. The words still explain why it worked.
- Adult learners: no baby talk, no exclamation storms, no puns in feedback. One light line per step at
  most, and never inside error feedback.
- Never blame: "Those came off at 180°F", not "You messed up" (NN/g error guidance).

### 2.7 Not becoming Clippy

Horvitz (CHI 99) lists "poor timing of action" and inadequate user control as key problems with
interface agents [read]. His principles that apply here:
- (3) Consider the user's attention when timing actions. Defer to "a time when action will be less
  distracting."
- (6) **"Efficient means by which users can directly invoke or terminate"** the agent.
- (7) Minimise the cost of poor guesses with "appropriate timing out and natural gestures for rejecting".
- (10) "Tasteful default behaviors and courtesies."

Clippy accounts [snippet]: it popped up uninvited, was hard to dismiss, and was "optimized for
first-time use" (Pratley), so it grated on repeat. Microsoft turned it off by default around Office
2000/XP; sources disagree on which.

Checklist:
- [ ] Never speaks without a learner action or a teaching milestone in this step.
- [ ] **"Hide guide"** toggle, visible and persistent (stored in progress). Hiding removes the *art* and
      keeps the feedback text.
- [ ] No modal bubbles. Nothing to dismiss before you can continue.
- [ ] Hints only when asked.
- [ ] No repeated lines on retry. Vary them by *content* (the new numbers), not by quips.
- [ ] Works the same the 5th time as the 1st: short, specific, skippable.

---

## 3. Character design for learning

### 3.1 Human vs anthropomorphic object vs animal

- **The evidence does not crown a type.** Castro-Alonso et al.: "students may learn similarly from
  different types of agents" [read]. Li 2025: appearance differences were not significant between groups
  [read]. Davis: humanoid agents slightly reduced load and "character" agents slightly raised it
  [snippet]. That is weak, and it applies to 3D-heavy studies.
- So **choose by function**:
  1. Can it **point** clearly? (Pointing is the active ingredient.)
  2. Does it **reinforce the concept** rather than compete with it?
  3. Can it be drawn **cheaply in flat 2D** with legible poses?
  4. Is it **not a seductive detail** (no jokes built into the design)?
- **Anthropomorphic object tied to the content:** Brom et al. found faces added to *content graphics*
  improved retention, comprehension and transfer (d+ 0.32–0.39) and reduced perceived difficulty
  [read]. A face on the thermometer the lesson is about is close to that manipulation. It is
  **[inference]** that a *guide* shaped like the key instrument gains the same benefit. No study I read
  tested a "concept-shaped agent" directly.
- **Animals as meat:** a pig, chicken or cow guide for a cooking-meat app invites the dark joke of a
  mascot cheerfully guiding its own cooking. It also changes species per cook (wings, ribs, beef).
  **Avoid.**
- **Human:** gestures are natural and it fits the author's first-person voice. But detailed human
  figures drift toward 3D or realism costs, and choices about skin tone, gender and age add
  representation decisions. Baylor & Kim's role findings (expert vs motivator) apply to any type
  [snippet].

### 3.2 Stylization

- **2D, flat, simple shapes, about 3–4 colours plus outline.** 2D beat 3D (0.38 vs 0.11) [read].
- Low detail keeps the character from competing with the chart (coherence).
- About **40–96px tall on screen**. It is a speaker tag with a pointer, not an illustration
  [inference].
- Use the app's palette, but **do not reuse the chart's series colours** on the character, or it will
  read as data [inference].

### 3.3 Expression states

| State | Used when | Pose cue (not colour alone) | Text always carries the meaning |
|---|---|---|---|
| **Neutral** | Default and resting | Upright, readout shows "--" or the current temp | — |
| **Explaining** | Step intro, hint | Slight lean toward the bubble, mouth open | Hint text |
| **Pointing** (left/up/down variants) | Feedback that refers to a chart point or control | Body or arm aimed at the target | The target named in words |
| **Concerned** | "Not quite" feedback, food-safety warning | Brows angled, slight lean back | Starts with "Not quite." or "Food safety:" |
| **Pleased** | Correct or good-enough result | Brows up, small upward bob | Starts with "That works." and gives the why |
| *(optional)* **Watching** | Sim running | Eyes toward the chart | — |

Keep it to about 5 poses: Herman-level expressiveness is not needed, and Castro-Alonso found motion and
nonverbal richness mostly not moderating.

### 3.4 Originality

- **USDA FSIS "Thermy"**, a food thermometer with a human face ("It's Safe to Bite When the Temperature
  is Right"), is a **copyrighted and trademarked** federal food-safety mascot [snippet: FSIS archive
  pages]. A dial-stem thermometer with a round dial for a face, arms and a chef vibe would read as
  Thermy. **Avoid** a round dial-as-face, a stem with arms, and the colours or shape of the Thermy art.
- **MEATER** (wireless probe, owned by Traeger) has a distinctive bullet probe with a wooden-look end
  cap. Do not model on it [snippet: MEATER site listing]. No Traeger, Pit Boss or ThermoWorks mascot
  turned up in search [snippet], but check again before shipping.
- Also avoid: Clippy's paperclip-with-eyebrows silhouette, a flame or fire with a face (many brands and
  Pixar's Elemental), Duolingo-style round green birds.
- Make it distinctive: an **asymmetric silhouette** and a **readout as the face** (digits frame the
  eyes), plus one signature feature, such as the probe cable coiled like a tail.

---

## 4. Accessibility

### 4.1 Text and announcements

- **The speech bubble is real text in the DOM.** Never text baked into SVG paths or images.
- **One announcement path.** The tutorial design notes specify one always-rendered
  `role="status" aria-live="polite"` region for feedback. Recommended structure [inference]:
  - **The bubble's text container *is* that live region** (always rendered, empty until there is
    feedback). The character art sits beside it, outside the region.
  - Do **not** also mirror the text into a separate visually hidden live region. Screen-reader users
    would hear it once (live) and then meet it twice when browsing.
  - "Hide guide" removes the art and the bubble's tail and styling. **The live region and its text stay**
    as a plain feedback panel.
  - Hints opened by the Hint button: put them in a normal (non-live) region tied to the button with
    `aria-expanded`/`aria-controls`. Focus stays on the button, and the expanded state tells the
    screen-reader user that the hint opened [inference; not checked against a source]. Never use
    assertive for hints (MDN: assertive "sparingly").
  - Sim milestones: announce milestones only, never ticks (already a design rule).
- Live regions are read as plain text, so a "Show me" button must sit **outside** the live text
  (from MDN).

### 4.2 The SVG

- The character art is **decorative** once its text lives in the bubble: `aria-hidden="true"` and
  `focusable="false"` on the `<svg>`. Do not give it a label that repeats each pose ("Pip looking
  concerned"); that is noise.
- If the speaker needs identifying, add a visible or visually hidden name in the bubble ("Pip:"),
  not a label on the art.
- The W3C decorative-images tutorial says decorative images should be ignored by assistive tech, and
  the choice of decorative vs informative "is a judgment that only the author can make" [read]. Here,
  nothing is conveyed by the art alone, so it is decorative.

### 4.3 Never expression or colour alone (WCAG 1.4.1)

- Every state's meaning is in the **first words** of the text ("Not quite.", "That works.",
  "Food safety:") plus an icon with a text label in the bubble.
- Concerned vs pleased must differ in **shape and pose**, not only colour, so they read in greyscale
  and forced-colours mode.
- Pointing is backed by the target named in text plus a highlight that is not colour-only (an outline
  or thickness change).
- Test in Windows forced colours: the bubble border and highlight ring should use `currentColor` or
  system colours [inference].

### 4.4 Motion (WCAG 2.2.2 Level A; 2.3.3 Level AAA; `prefers-reduced-motion`)

- **2.2.2 Pause, Stop, Hide (A):** moving content that "starts automatically", "lasts more than five
  seconds" and is "presented in parallel with other content" needs a way to pause, stop or hide it
  [read]. A **looping idle animation next to the lesson meets that description** (my reading; the page
  doesn't discuss characters). Simplest compliance: **no perpetual idle loop**. Every animation is a
  short one-shot under 1s, tied to an event. The Hide guide toggle is the stop mechanism.
- **2.3.3 Animation from Interactions (AAA):** interaction-triggered motion can be disabled.
  Vestibular reactions include "dizziness, nausea and headaches". C39, `prefers-reduced-motion`, is a
  sufficient technique [read].
- **Reduced motion behaviour:** pose changes become **instant swaps or under-150ms opacity cross-fades**.
  No bob, lean, slide, scale or arm swing. The highlight ring appears without a pulse. Motion's
  `<MotionConfig reducedMotion="user">` "automatically" disables transform and layout animations and
  keeps opacity and colour [read]. Use `useReducedMotion()` where a custom fallback is needed.

### 4.5 Cognitive load for learners with disabilities (W3C COGA, *Making Content Usable*) [read, partial]

- "I need to turn distractions off easily" (Objective 5) maps to the **Hide guide** toggle.
- Help "available at any point" and help "clearly differentiated" from content map to a hint button
  always in the same place, and bubble styling distinct from lesson prose.
- "Let users control when the content moves or changes" (Pattern 4.9.1) means no auto-advancing
  bubbles and no timeouts.
- "Processes that do not rely on memory" means the last feedback stays visible until the next attempt,
  and earlier feedback can be re-read (for example a "Previous attempts" list).
- "Clear error messages, so I know exactly what to do" is the what/why/next format.
- Short chunks: 1–3 sentence bubbles.

---

## 5. Animation guidance

### 5.1 Principles

- **Every movement is tied to content** (PRODUCT.md: "every animation explains a change, a cause, or
  where to look"). The supported gesture is **pointing at the relevant element** (Li et al. 2023;
  Davis 2018). General liveliness is not supported (Castro-Alonso).
- **No idle loop** (2.2.2 above). If something must feel alive, a single blink or settle on entering,
  and then stillness.
- **Frequency rule:** NN/g says the more often an animation is seen, the shorter and subtler it should
  be [read]. The guide reacts on every attempt, so its reactions must be tiny.

### 5.2 Timing (NN/g ranges [read], mapped to guide events [inference])

| Event | Duration | Easing |
|---|---|---|
| Pose swap (neutral → concerned) | 120–200 ms | ease-out |
| Bubble appears | 200–250 ms (opacity plus at most 4px rise) | ease-out |
| Bubble leaves or replaces | 150–200 ms (exits shorter than entrances) | ease-in |
| Point gesture (rotate toward target) | 250–350 ms, then **hold** | ease-out, or a stiff spring with no overshoot loop |
| Target highlight ring | 200–300 ms in; hold until the next action | ease-out |
| Pleased bob | one 300–400 ms up-and-settle, **once** | spring, low bounce |
| Guide show/hide toggle | 200–300 ms | ease-out |

NN/g: 100–500 ms covers most UI. About 100 ms for small feedback, 200–300 ms for substantial changes,
up to 400 ms for large moves. Near 500 ms "start to feel like a real drag". Linear motion "looks weird
and unnatural".

### 5.3 Cheap implementation: SVG + Motion

- **Pose swapping, not rigging.** One inline `<svg>` with a `<g>` per pose (or a shared body plus
  swappable `<g>` for face and arm). Render the active pose and cross-fade with `AnimatePresence`
  (opacity only). Five poses cost about 5 small groups, a few KB inline.
- **One or two "bones" at most:** rotate the pointing arm or probe tip with `rotate` and a set
  `transformOrigin`. On SVG children, set `transform-box: fill-box` (or Motion's `originX/originY`) so
  the pivot is the shoulder, not the SVG origin [inference: standard SVG transform behaviour].
- **Avoid path morphing** (`d` interpolation). It needs matching path structures or a library, repaints
  every frame, and gains nothing for learning.
- **Only animate `transform` and `opacity`.** Motion's docs call these the "safest values to animate
  across all devices" and say they skip layout and paint [read]. Avoid animating `filter` drop-shadows
  on the character during sim runs, and anything that changes layout (bubble height) mid-animation.
  Reserve space for the bubble so new text doesn't shift the chart (CLS).
- `will-change: transform` only on the pointing arm, if at all. Motion warns layers cost GPU memory.
- **Keep the guide out of the sim's render loop.** The chart updates many times a second. The guide's
  state should change only on discrete events (attempt submitted, milestone crossed). Use a small
  reducer or store, and memoize the SVG so a chart tick doesn't re-render it.
- Wrap the app in `<MotionConfig reducedMotion="user">`. In the guide, branch on `useReducedMotion()`
  to skip the bob and arm rotation (opacity swap only).
- Test on a mid-range phone with 4x CPU throttle in DevTools while the sim runs.

---

## 6. Character concepts for Smoke School

All are flat 2D, about 5 poses, and docked beside the simulator.

1. **Pip, the leave-in probe** *(recommended)*. A stubby wired meat probe: a pointed steel tip, a
   rounded grip with a small LCD readout as the face (two short dash eyes inside the display frame), and
   a braided cable that curls like a tail. It points with its tip. Its readout can show the actual
   internal temperature in neutral, so "temperature, not time" is literally its face.
   *Why the research supports it:* the tip is a natural deictic pointer (pointing is the active
   ingredient: Li et al. 2023, Davis 2018). A face on the core content object is close to Brom et al.'s
   anthropomorphism manipulation (d+ ≈ 0.32–0.39). It is simple 2D (Castro-Alonso). Because it is
   the measuring instrument, nothing about it is a seductive detail.
   *Originality:* not a dial-face stem thermometer (Thermy), not a bullet wireless probe (MEATER).

2. **The pitmaster (author stand-in)**. A simple flat human figure in an apron with a probe in hand,
   speaking in the author's first person.
   *Why:* it fits the brand voice. Human gesture is the most studied embodiment case (Mayer 16 of 17).
   Baylor & Kim's "mentor" role (expert plus motivator) fits.
   *Against:* more drawing per pose, representation choices, and it is easy to slide into a static
   portrait, which is the image-principle case (d = 0.19) if it doesn't point.

3. **Ember, the pellet**. A single wood pellet with a face, glowing slightly when "hot".
   *Why:* tied to the pellet-grill context; a tiny, cheap 2D shape.
   *Against:* it represents **fuel and pit heat, not internal temperature**, so it leans the learner
   toward the wrong variable. A cylinder is also a weak pointer. Acceptable, but it fights the lesson.

4. **The grill-lid dial gauge**. The grill's own dome thermometer with a face.
   *Why:* an instrument tied to temperature.
   *Against:* it teaches the **wrong** temperature. Lid gauges read pit air, and section 1 of the
   lesson is about the difference between pit and internal temperature. It is also the shape closest to
   Thermy. **Reject**, but it is useful to mention as the *contrast* in the basics step.

**Recommendation: Pip, the leave-in probe.** It carries the one idea the app teaches, points at things
by its shape, stays small and flat, and gives every speech bubble a reason ("I read 180°F at the thick
end"). Keep the author's first-person voice in the lesson body. Pip speaks only in feedback, hints and
milestones. Ship a "Hide guide" toggle that leaves the feedback text in place.

---

## 7. Do / Don't checklists

### Do
- [ ] Make the guide the **feedback panel's speaker**. Its bubble is the existing `role="status"` region.
- [ ] Point with body or tip **and** highlight the target **and** name it in words.
- [ ] Use second person, with a number and a why in every line: what / why / next.
- [ ] Keep it to 1–3 sentences, a verification word first, text that appears whole.
- [ ] Dock it beside the simulator on desktop and inline above the feedback on phones; same place every
      step.
- [ ] Use flat 2D, about 5 poses, and pose swapping with opacity cross-fades.
- [ ] `aria-hidden="true" focusable="false"` on the SVG.
- [ ] Persistent **Hide guide** toggle that keeps the text.
- [ ] `MotionConfig reducedMotion="user"`, and instant pose swaps under reduced motion.
- [ ] Animate transform and opacity only; keep it out of the chart's render loop.
- [ ] Check the silhouette against Thermy and MEATER before finalising.

### Don't
- [ ] Don't loop an idle animation (2.2.2), bob on every frame, blink forever or breathe.
- [ ] Don't speak while the learner is manipulating a control, or offer hints unasked.
- [ ] Don't praise without a reason ("Great job!"), joke in error feedback, or pun on every step.
- [ ] Don't put meaning in the expression or colour alone.
- [ ] Don't announce the bubble twice (no second hidden live region), or use `role="alert"` for normal
      feedback.
- [ ] Don't use a typewriter effect, modal bubbles or dismiss-to-continue.
- [ ] Don't use 3D, realism or an animal destined for the smoker.
- [ ] Don't float the guide over the chart or controls on phones.
- [ ] Don't move focus to pointed-at targets without the learner asking.

---

## Sources

**Read (page or PDF text):**
- Mayer, R. E., *Research-Based Principles for Designing Multimedia Instruction* (chapter in *In Their
  Own Words*, table values based on Mayer 2021):
  https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf
- Lester et al. (1997), *The Persona Effect*, CHI 97: https://chi1997.acm.org/proceedings/paper/jl.html
- Castro-Alonso, Wong, Adesope & Paas (2021), abstract page: https://repub.eur.nl/pub/133141
- Schroeder, Adesope & Gilbert (2013), abstract:
  https://rex.libraries.wsu.edu/esploro/outputs/journalArticle/How-Effective-are-Pedagogical-Agents-for/99900601056901842
- Schroeder & Adesope (2014), abstract:
  https://rex.libraries.wsu.edu/esploro/outputs/journalArticle/A-Systematic-Review-of-Pedagogical-Agents/99900601053701842
- Li, Wang, Ding, Zhang & Wang (2025), agents and cognitive load meta-analysis:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC12328452/
- Brom, Stárková & D'Mello (2018), emotional design meta-analysis (author manuscript):
  https://artemis.ms.mff.cuni.cz/main/papers/emodesign_manuscript_1rev_180928_FINAL_norev.pdf
- Horvitz (1999), *Principles of Mixed-Initiative User Interfaces*, CHI 99:
  https://www.interruptions.net/literature/Horvitz-CHI99-p159-horvitz.pdf
- W3C, Understanding SC 2.2.2 Pause, Stop, Hide: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- W3C, Understanding SC 2.3.3 Animation from Interactions:
  https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- W3C, *Making Content Usable for People with Cognitive and Learning Disabilities* (first ~100k characters
  only): https://www.w3.org/TR/coga-usable/
- W3C WAI, Decorative Images tutorial: https://www.w3.org/WAI/tutorials/images/decorative/
- Motion, React accessibility (reduced motion): https://motion.dev/docs/react-accessibility
- Motion, performance: https://motion.dev/docs/performance
- NN/g, *Executing UX Animations: Duration and Motion Characteristics*:
  https://www.nngroup.com/articles/animation-duration/
- Science of Learning substack, summary of Li, Wang & Mayer (2023) (secondary source):
  https://scienceoflearning.substack.com/p/edu-snippets-93d
- Sundararajan & Adesope (2020), repository record (metadata only, no numbers):
  https://rex.libraries.wsu.edu/esploro/outputs/journalArticle/Keep-it-Coherent-A-Meta-Analysis-of/99900601155501842
- Project context: `PRODUCT.md` in this repo.

**Search snippet only (not read; verify before citing):**
- Davis (2018), gesturing meta-analysis, near transfer g = 0.39: https://data.zhenzhi.com/details/1/913707970
  (403 when fetched)
- Li, Wang & Mayer (2023), *Learning and Instruction* 84, pointing vs gaze: https://eld.bl.uk/catalog/100175079339_0x000001
  (ScienceDirect returned 403)
- Wang, Li, Mayer & Liu (2018) and Li et al. (2019), gesturing agents (via search results citing them):
  https://educationaltechnologyjournal.springeropen.com/articles/10.1186/s41239-021-00256-z
- Wang et al. (2023), affective agents and intrinsic motivation (secondhand, via):
  https://link.springer.com/article/10.1007/s10648-025-10050-2
- Dai et al. (2024), AI virtual agents in simulations, g = 0.43: https://www2.hawaii.edu/~cdai/papers/2024/Effects_AISR_MetaAlysis_2024.pdf
- Heidig & Clarebout (2011): https://katalog.lib.cas.cz/KNAV/EdsRecord/edselp,S1747938X10000424
- Baylor & Kim (2005): https://amybaylor.com/pubs/2005ijaied/
- Sundararajan & Adesope (2020), 58 studies, 7,500+ students: https://news.wsu.edu/2020/03/19/seductive-details-inhibit-learning/
- Rey (2012) moderator (limited study time), via: https://link.springer.com/article/10.1007/s11251-023-09632-w
- *Inconsistent seduction* (2021) critique: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8442593/
- Mayer personalization / embodiment values from other editions (search summary):
  https://www.cambridge.org/core/books/multimedia-learning/personalization-voice-and-image-principles/97F9B31362E6491806A4718FECCADE3D
- Clippy history: https://www.mentalfloss.com/technology/computers/tragic-life-clippy-worlds-most-hated-virtual-assistant ,
  https://thenewstack.io/humanity-vs-clippy-lessons-from-microsofts-failed-virtual-assistant/ (403 when fetched),
  https://office-watch.com/2026/microsoft-clippy-history-copilot/
- USDA FSIS Thermy (archived pages; fetch returned empty):
  https://webarchive.library.unt.edu/eot2008/20081031094610/http://www.fsis.usda.gov/Food_Safety_Education/Guidelines_Use_Thermy_Art/index.asp
- MEATER / Traeger: https://www.meater.com/about-us

**Could not verify:** the overall g of Schroeder, Adesope & Gilbert (2013) (a search answer claimed
0.19; not found in any page read), the g of Sundararajan & Adesope (2020), and Rey (2012)'s pooled d
values. None are used as numbers above.
