# Pedagogy principles for Smoke School: what the learning-science evidence supports

Scope: a 10-minute, self-paced, interactive tutorial for adult beginners, built around one idea ("cook to temperature, not time"), with a basics step, three simulated cooks, a slicing step and a final check quiz. For each principle it gives the evidence strength, boundary conditions and things not to claim.

## How to read this

- **Strength** is a judgment of the evidence: *strong* (several meta-analyses, replicated in real courses), *moderate* (meta-analysis exists but effects are smaller, narrower or moderator-dependent), *mixed* (meta-analyses or large studies disagree, or the effect reverses under known conditions).
- **Source status** after each citation:
  - `[V]` citation and the number quoted were seen in the paper, its abstract, or a record of it.
  - `[P]` citation confirmed, but the number comes from a secondary source that quotes the paper.
  - `[U]` cited from general knowledge of the literature; not opened or confirmed in this pass. Check before quoting publicly.
- Effect sizes (d, g) are standardized mean differences. As a rough guide 0.2 is small, 0.5 medium, 0.8 large, but lab effects usually shrink in real settings, and almost all of this research is on school and university students learning academic material, **not** adults learning a cooking skill in 10 minutes. Every application below is an inference from that literature, not a tested result for this tutorial.
- One caveat applies to the whole file: none of these studies measured whether someone later cooked better food. The honest claim is "designed using methods that improve retention and transfer in controlled studies", not "proven to make you a better pitmaster".

## Summary table

| # | Principle | Strength | Typical effect | Fit for a 10-minute tutorial |
|---|-----------|----------|----------------|------------------------------|
| 1 | Retrieval practice | Strong | g about 0.5 | High: the check quiz, plus small recalls between steps |
| 2 | Pretesting / prequestions | Moderate | g about 0.5 on asked items only | High, if kept to one or two questions |
| 3 | Elaborated feedback | Strong | 0.49 vs 0.05 for right/wrong only | Very high: feedback after each cook |
| 4 | Feedback timing | Mixed | about zero in the largest field study | Low stakes: immediate is fine |
| 5 | Multimedia: coherence, signaling, contiguity | Strong | medians 0.4 to 1.1 in lab studies | Very high: chart and basics step |
| 6 | Segmenting and pre-training | Moderate to strong | small to medium | High: already the step structure |
| 7 | Personalization and the mascot | Moderate (style), weak (agent) | d 0.3 to 0.5; agents g about 0.2 | Medium: keep the voice, keep the mascot quiet |
| 8 | Worked examples and fading | Strong for novices | medium | High: wings as the worked cook |
| 9 | Expertise reversal | Moderate | reverses with prior knowledge | Medium: let experienced users skip |
| 10 | Guided vs unguided discovery | Strong | unguided d = -0.38, guided d = +0.30 | Very high: this is the simulator |
| 11 | Predict-observe-explain | Moderate | positive, few meta-analyses | High: one prediction per cook |
| 12 | Productive failure | Mixed | g = 0.36, not for procedures | Medium: allow failure, do not require it |
| 13 | Spacing | Strong in general, weak in 10 min | large across days | Low inside one session |
| 14 | Interleaving | Moderate, material-dependent | g = 0.42 | Medium: mix cuts in the final check |
| 15 | Varied practice and contrasting cases | Moderate | d = 0.50 for case comparison | Very high: three cuts, one rule |
| 16 | Self-explanation | Moderate | g = 0.55 | Medium: one "why" prompt, no typing |

## 1. Retrieval practice (the testing effect)

**Finding.** Trying to recall something from memory strengthens it more than reading it again. A quiz is therefore a learning event, not only a measurement. The benefit is larger when the answer is followed by feedback and when the final test comes days later rather than minutes later.

**Strength: strong.** Rowland (2014) pooled testing-versus-restudy experiments and found g = 0.50, rising to about 0.69 at retention intervals over a day `[P]`. Adesope, Trevisan and Sundararajan (2017) report practice tests beating restudy and all other comparison conditions; the commonly quoted g = 0.70 is `[P]`. Pan and Rickard (2018) found testing also transfers to new questions, most for application and inference questions, least when items are merely reworded; overall transfer d about 0.40 `[P]`. Dunlosky et al. (2013) rate practice testing "high utility" `[V]`. Szpunar, Khan and Schacter (2013) found short tests between segments of an online lecture reduced mind wandering and improved learning `[V]`; a later replication effort found weaker attention effects, so treat the mind-wandering part as moderate.

**Boundary conditions.** The benefit over restudy is smallest on an immediate test, which is exactly where a 10-minute tutorial's final quiz sits; the payoff is in what the learner remembers next weekend, which the tutorial cannot measure. Without feedback, wrong answers can stick. Multiple-choice lures can be learned as facts if not corrected. Recognition questions are weaker than recall.

**In this tutorial.**
- Make the final check ask for decisions, not definitions: "the probe reads 195 F and the bones bend but do not crack: wrap, wait or pull?" Application questions are where transfer was strongest.
- Add one retrieval moment at the start of each later cook ("before you set anything: what told you the wings were done?") so recall is spread through the session instead of saved for the end.

## 2. Pretesting and prequestions

**Finding.** Answering a question about material before learning it, even wrongly, improves later memory for the answer once it is taught. The learner's attention is directed to the questioned information.

**Strength: moderate.** Richland, Kornell and Kao (2009) named the pretesting effect `[V]`. Carpenter and Toftness (2017) found prequestions before video segments helped, in that study for non-questioned material too `[V]`. The preregistered meta-analysis by St. Hilaire, Chan and Ahn (2024) found a moderate effect for the questioned information (g = 0.54, k = 97) and described the effect on non-questioned information as virtually absent `[V for 0.54; exact general-effect value not seen]`. Pan and Carpenter (2023) conclude it often helps but the size depends on procedure and on how learning is measured `[V]`.

**Boundary conditions.** The benefit is mostly specific to what was asked, so a prequestion is a spotlight, not a general warm-up: ask about the thing that matters most. The correct answer must arrive afterwards. Repeated failure can discourage beginners, so keep it to one or two questions and frame them as guesses.

**In this tutorial.**
- Open with one guess before the basics step: "How do you know a rack of ribs is done? A timer / the colour / the internal temperature and feel." Do not mark it wrong; say the answer is coming, then return to the learner's own guess when the basics step reveals it.
- Reuse the same question in the final check so the learner sees their own change.

## 3. Feedback content: elaborated beats right/wrong

**Finding.** Feedback that only says correct or incorrect does almost nothing. Feedback that gives the right answer helps. Feedback that also explains why, or says what to do next, helps most, especially for understanding rather than rote recall. Feedback about the person ("great job, you're a natural") carries no task information and is the least useful kind.

**Strength: strong.** Van der Kleij, Feskens and Eggen (2015), a meta-analysis of feedback in computer-based learning (40 studies, 70 effects), report mean effects of about 0.05 for knowledge of result, 0.32 for knowledge of the correct response and 0.49 for elaborated feedback, with the advantage largest for higher-order outcomes `[P]`. Wisniewski, Zierer and Hattie (2020) found an overall d = 0.48, with high-information feedback at 0.99, corrective at 0.46 and reinforcement or punishment at 0.24 `[V]`. Hattie and Timperley (2007) distinguish task, process, self-regulation and self levels, and judge praise for task performance ineffective because it carries little learning information `[V]`. Kluger and DeNisi (1996) found feedback helps on average (d about 0.41) but over a third of interventions lowered performance, more so as attention moved toward the self `[P]`. Shute (2008) is the standard guideline review: keep feedback specific, tied to the task, in manageable units, and not comparative `[V for citation; guidelines `[U]`]`.

**Boundary conditions.** Long feedback is skipped, and on a phone "manageable units" is short. Elaboration must be about the cause, not a restatement of the answer. The 0.99 figure rests on 42 effects and should not be quoted as a promise.

**In this tutorial.**
- After each cook, structure the result as: what happened (the outcome), why (one causal sentence tied to a marked point on the timeline, e.g. "you pulled at 185 F, before the collagen had rendered"), and what to change next time. Three short lines, in that order.
- Remove or shrink grades and stars that say only good or bad. If a score stays, put the causal line above it. Praise the decision ("you waited for the probe, not the clock"), never the person.

## 4. Feedback timing

**Finding.** Whether feedback should be immediate or delayed has no single answer. Older reviews found immediate feedback better in applied classroom studies and delayed feedback better in some lab studies (Kulik and Kulik 1988 `[P]`). The largest field test, ManyClasses 1 (Fyfe et al. 2021; 38 college classes, over 2,000 students), found essentially no overall difference (estimate 0.002) and no reliable moderators among 40 preregistered ones `[V]`. Van der Kleij et al. (2015) found no significant timing interaction `[P]`.

**Strength: mixed.** Do not claim "immediate feedback is proven best".

**In this tutorial.** Timing is a design choice, not an evidence claim. In a simulation there is a natural answer: let the consequence play out first (the cook finishes, the result appears), then explain. Do not interrupt a decision in progress with a correction; that turns the simulation into a guessing game and removes the observation step (see section 11). Hints on request are a different thing and are fine.

## 5. Multimedia principles that reduce wasted effort: coherence, signaling, contiguity

**Finding.** People learn better when extra material is removed (coherence), when cues point at what matters (signaling), and when words sit next to the part of the picture they describe (spatial contiguity) rather than in a separate legend or paragraph.

**Strength: strong, with a caveat.** Mayer and Fiorella's handbook chapter reports median effect sizes of 0.86 for coherence (23 of 23 tests), 0.41 for signaling (24 of 28) and 1.10 for spatial contiguity (22 of 22) `[V]`. These are medians from mostly short lab lessons, many from one research group, so real-world effects are likely smaller. Independent meta-analyses agree in direction: Schneider, Beege, Nebel and Rey (2018) on signaling `[V for citation]`; Sundararajan and Adesope (2020), 58 studies and over 7,500 learners, found interesting-but-irrelevant "seductive details" lowered learning, more so when placed beside relevant diagrams `[V; exact g not seen]`. Noetel et al. (2022), an overview of 29 reviews (1,189 studies), found robust support for coherence, segmentation, personalization and others `[V]`.

**Boundary conditions.** Signaling helps most when the display is complex and the learner is a novice; too many highlights cancel out. The modality principle (narration instead of on-screen text) is well supported in the lab but is a poor fit here: audio conflicts with phone use in public and creates a WCAG burden, so it is reasonable to skip it and say why.

**In this tutorial.**
- Label the timeline directly: put "stall", "wrap here" and the target-temperature line on the chart at the point they refer to, not in a legend or a paragraph below. On a phone this is the single most relevant principle, because a legend can be a scroll away from the line it explains.
- Audit each screen for seductive details: barbecue trivia, decorative animation and mascot jokes that do not serve "temperature, not time" should go, especially from the cook screens.

## 6. Segmenting and pre-training

**Finding.** Breaking a lesson into learner-paced parts beats one continuous presentation, and teaching the names and behaviour of the key parts first makes the main lesson easier to follow.

**Strength: moderate to strong.** Rey et al. (2019) pooled 56 investigations (88 comparisons) and found a significant segmenting effect, small to medium for retention and transfer `[V]`. Mayer's handbook medians for segmenting and pre-training (about 0.79 and 0.75 in the 2014 edition) are `[U]`.

**Boundary conditions.** In Rey et al., learners with higher prior knowledge benefited more on retention, which is the opposite of the usual assumption that segmenting is mainly for novices `[V]`. Too many tiny steps add navigation cost. Pre-training must stay short or it becomes the lecture it was meant to prevent.

**In this tutorial.**
- Keep the basics step as pre-training for exactly the terms the simulator uses (pit temperature, internal temperature, the stall, wrapping, resting) and nothing else. If a term does not appear in a cook, cut it.
- Within a cook, keep the phases learner-paced: set up, watch, decide, result. Never auto-advance past a decision point.

## 7. Personalization and the mascot

**Finding.** Conversational wording ("your ribs", "you'll see") produces better learning than formal wording. On-screen characters, by contrast, add only a little.

**Strength: moderate for style, weak for the character.** Ginns, Martin and Marsh (2013) found d = 0.30 for retention and 0.54 for transfer from conversational style `[V]`. Mayer's own medians are larger and vary by edition (0.79 to 1.3), so do not quote one `[V that they vary]`. For pedagogical agents, Schroeder, Adesope and Gilbert (2013; 43 studies) found a small positive effect `[V; number not seen]`, and Castro-Alonso et al. (2021) found g = 0.20 overall, with simple 2D agents (0.38) doing better than 3D ones (0.11) `[V]`.

**Boundary conditions.** In Ginns et al. the style effect was small and non-significant in lessons longer than 35 minutes, so a 10-minute tutorial is inside the range where it held `[V]`. A mascot is also a potential seductive detail (section 5): the benefit comes from useful hints, not from the character.

**In this tutorial.**
- Keep second-person, plain wording everywhere. This is cheap and inside the supported range.
- Give the mascot a job: every line it says should be a hint or a causal explanation. Keep it a flat 2D figure, static by default, and never let it cover the chart.

## 8. Worked examples and fading

**Finding.** Novices learn more from studying a solved example than from solving the same problem cold, because unguided problem solving spends effort on search rather than on understanding. The best sequence moves from a full example, to partly completed ones, to independent problems.

**Strength: strong for novices.** The worked-example effect is a central result of cognitive load theory. A 2023 meta-analysis in mathematics (Barbieri et al., Educational Psychology Review 35, article 11) found a medium effect `[V; author list not confirmed]`. Fading is from Renkl and Atkinson (2003) `[U]`. Dunlosky et al. did not rate worked examples; the technique is about instruction design rather than study habits.

**Boundary conditions.** The benefit disappears and then reverses as knowledge grows (section 9). Examples only work if the learner processes them; a passively watched demo teaches little. Notably, Barbieri et al. found worked examples paired with self-explanation prompts did *worse* than examples alone, so do not stack prompts on every example `[V]`.

**In this tutorial.**
- Make the three cooks a fading sequence. Wings: most settings pre-filled with the reason shown, learner makes one decision (when to pull). Ribs: learner sets pit temperature and decides when to wrap, with a hint available. Tri-tip: learner makes every decision with no pre-fill.
- If all three cooks currently give the same amount of help, that is the first thing to change.

## 9. Expertise reversal and cognitive load

**Finding.** Guidance that helps beginners gets in the way of people who already know the material: they have to reconcile the instructions with what they know. Help should therefore shrink as skill grows.

**Strength: moderate.** Kalyuga, Ayres, Chandler and Sweller (2003) is the original review `[V]`. A 2025 meta-analysis (Tetzlaff, Simonsmeier, Peters and Brod; 60 studies, 5,924 participants) confirms the pattern and adds an asymmetry: giving novices help matters more than withholding it from experts `[V; pooled value not seen]`. Cognitive load theory itself is influential but its three load types are hard to measure separately, so use it as a design heuristic, not as something the tutorial "measures".

**Boundary conditions.** The asymmetry is the practical point: when in doubt, err toward help, and make it skippable rather than removing it.

**In this tutorial.**
- Let people who already own a smoker skip the basics step or collapse the explanations, without penalty.
- Make mascot hints opt-in after the first cook, so they fade for those who do not need them.

## 10. Learning from simulations: guided beats unguided discovery

**Finding.** Leaving beginners to explore and work out the rules themselves is consistently worse than teaching them directly. Exploration with support (feedback, hints, worked examples, prompts to explain) is better than both pure exploration and pure telling.

**Strength: strong.** Alfieri, Brooks, Aldrich and Tenenbaum (2011; 164 studies) found unassisted discovery worse than explicit instruction (d = -0.38) and enhanced discovery better than other instruction (d = 0.30) `[V]`. Kirschner, Sweller and Clark (2006) give the cognitive-load argument against minimal guidance `[V]`; the reply by Hmelo-Silver, Duncan and Chinn (2007) agrees unguided approaches lack support and argues that well-designed inquiry is heavily scaffolded `[V]`, so the two sides converge on "guide it". Lazonder and Harmsen (2016; 72 studies) found guidance improves inquiry learning; the often-quoted d = 0.50 to 0.71 is `[P]`. D'Angelo et al. (2014) found simulations with added supports beat plain simulations (g = 0.49) `[V]`. De Jong and van Joolingen (1998) catalogue where simulation learners struggle (forming hypotheses, designing experiments, reading data) and which supports help `[V for citation; content `[U]`]`.

**Boundary conditions.** Most of this is school science and maths. The supports that worked are specific: limiting the number of variables at once, prompting a hypothesis, and explaining results.

**In this tutorial.**
- Limit the free variables per cook. Do not expose pit temperature, wrap timing, pull temperature and rest time all at once on the first cook; add one new decision per cook (this is also the fading in section 8).
- After every run, connect the outcome to the specific choice that caused it and mark that moment on the timeline. A simulator that returns only "dry" or "perfect" is unassisted discovery.

## 11. Predict-observe-explain

**Finding.** Asking for a prediction before showing the result makes the learner commit to their current belief, notice when the result differs, and attend to the explanation. Demonstrations watched without a prediction can leave understanding unchanged.

**Strength: moderate.** The predict-observe-explain routine is from White and Gunstone (1992) `[U]`. Crouch et al. (2004) is the usual citation for physics demonstrations helping only when students predict first `[P: seen cited, not opened]`. Brod (2021) reviews predicting as a strategy and reports benefits in the studies covered, while limiting his claims to simple declarative learning `[V]`. No meta-analysis specific to predict-observe-explain in simulations was found in this pass; pretesting (section 2) is the nearest.

**Boundary conditions.** The explanation step is what does the teaching; prediction alone can entrench a wrong idea. Predictions take time, so one per cook is the budget.

**In this tutorial.**
- Before each cook runs, ask one prediction with tappable options: "About when will these ribs hit 200 F? 3 h / 5 h / 7 h." Then show the actual curve with the learner's guess marked on it.
- Use the stall as the surprise: ask "what will the temperature do between 150 and 170 F?" before the chart flattens. The mismatch between a straight-line guess and the plateau is the lesson of the whole tutorial.

## 12. Productive failure

**Finding.** Struggling with a problem before being taught the solution can lead to deeper understanding than being taught first, provided the instruction afterwards builds on what the learner tried.

**Strength: mixed.** Sinha and Kapur (2021; 53 studies, 166 comparisons) found a moderate advantage for problem-solving-first (g = 0.36, 95% CI 0.20 to 0.51) `[V]`. The same analysis found the benefit was for conceptual understanding and transfer, not for procedural learning, depended on following the full productive-failure design, and reversed for younger learners `[P]`. A corrected estimate of g = 0.87 is quoted in some summaries `[P]`; use 0.36.

**Boundary conditions.** This is in tension with sections 8 and 10, and the tension is real: the positive results come from carefully designed problems followed by consolidation, in sessions far longer than 10 minutes. It is not a licence for "let them fail and figure it out".

**In this tutorial.**
- Allow a bad cook and make it cheap: one-tap retry, with the previous attempt's curve left faintly visible so the two runs can be compared. Never force a failure, and never end a cook on failure without the explanation and a retry.
- Do not describe the tutorial as using "productive failure" unless a cook deliberately precedes the instruction it relates to. "Safe to get wrong, and each miss is explained" is the accurate description.

## 13. Spacing

**Finding.** Study spread over time is remembered far better than the same study packed together.

**Strength: strong in general, weak for this use.** Dunlosky et al. rate distributed practice "high utility" `[V]`. Cepeda et al. (2006, Psychological Bulletin) is the standard review `[U]`; a later meta-analysis is reported as g about 0.74 for spaced versus massed practice `[P]`.

**Boundary conditions.** The large effects come from gaps of days to weeks. Inside 10 minutes the gap is a few minutes with other material in between. That is better than immediate repetition, but no source found in this pass quantifies it, so treat within-session spacing as plausible and unmeasured `[U]`.

**In this tutorial.**
- Bring the key idea back at widening gaps inside the session: basics, then each cook's result, then the check. Returning to "what told you it was done?" three times with other content between is the realistic version.
- The real spacing happens after the tutorial. Offer something to take away (a one-screen temperature card to save or print). Do not claim the tutorial "uses spaced repetition".

## 14. Interleaving

**Finding.** Mixing different kinds of problems, rather than finishing all of one kind before the next, improves the ability to tell which approach a new problem needs.

**Strength: moderate and material-dependent.** Brunmair and Richter (2019; 59 studies, 238 effects) found g = 0.42 overall, largest for visual categories such as paintings (0.67), small for mathematics, and they advise caution for expository text and words `[V]`. Dunlosky et al. rate it "moderate utility" `[V]`.

**Boundary conditions.** Interleaving helps discrimination between similar-looking things. It feels harder and learners rate it worse while doing it. Interleaving the first exposure to three unfamiliar cooks would add load for beginners and conflict with fading.

**In this tutorial.**
- Keep the cooks blocked (wings, then ribs, then tri-tip) but interleave the final check: mix cuts so each question first requires working out which cut and which target applies.
- Good discrimination item: show three temperature curves and ask which is the tri-tip.

## 15. Transfer: varied practice and contrasting cases

**Finding.** People rarely extract a general rule from one example; they remember the surface story. Comparing two or more cases that differ on the surface but share the principle is one of the more reliable ways to get a rule that carries to new situations.

**Strength: moderate.** Alfieri, Nokes-Malach and Schunn (2013; 57 experiments, 336 tests) found d = 0.50 for learning through case comparison `[V]`. Gick and Holyoak (1983) showed two analogues plus a prompt to compare greatly increased spontaneous transfer `[P]`. Rittle-Johnson and Star (2007) found comparing solution methods best supported conceptual knowledge and flexibility `[V]`. Schmidt and Bjork (1992) argue varied practice slows acquisition but improves retention and generalization `[P]`.

**Boundary conditions.** Comparison works when the learner is prompted to compare and when the cases are visible together or close in time. Far transfer (to brisket, to a different smoker) is the hardest outcome in the literature; a 10-minute tutorial should promise the rule, not mastery of every cut.

**In this tutorial.**
- The three cuts are already varied practice: different times and targets, same rule. Make the comparison explicit with one screen after the third cook: three curves side by side, three different durations, each ended by a temperature. Ask "what do these three have in common?"
- Add a contrasting pair: the same cut cooked by the clock and by the probe, with two different results.
- Put one unseen cut in the final check (e.g. pork shoulder with a stated target) to test the rule.

## 16. Self-explanation

**Finding.** Prompting learners to explain why a step works, in their own words, improves understanding.

**Strength: moderate.** Bisra, Liu, Nesbit, Salimi and Winne (2018; 64 reports, about 6,000 participants) found g = 0.55 `[P: number from the related dissertation]`. Dunlosky et al. rate it "moderate utility", mainly because of the time it takes `[V]`.

**Boundary conditions.** Most studies used typed or spoken explanations from undergraduates. Typing on a phone is slow, and free text cannot be checked without a human. Selecting an explanation from options is a weaker form with thinner evidence `[U]`. See also the negative interaction with worked examples in section 8.

**In this tutorial.**
- Use one "why" prompt per cook at most, as a choice among explanations: "The ribs came out tough because: pulled before the collagen rendered / pit too hot / rested too long."
- Place it after a result, where it doubles as the elaborated feedback in section 3.

## Cross-check against Dunlosky et al. (2013)

Dunlosky, Rawson, Marsh, Nathan and Willingham (2013) rated ten study techniques `[V]`:

| Rating | Techniques | Used above |
|--------|------------|-----------|
| High | Practice testing, distributed practice | Sections 1, 13 |
| Moderate | Interleaved practice, self-explanation, elaborative interrogation | Sections 14, 16 |
| Low | Summarization, highlighting, keyword mnemonic, imagery for text, rereading | Not relied on |

Two notes. The review is about techniques students apply themselves, so instructional-design results (multimedia, worked examples, feedback, guidance) are outside it and its silence is not a judgment on them. And its "low" list is a useful warning: a "key takeaways" recap that the learner only rereads is the weakest option. Turn the recap into retrieval (ask, then show).

## What not to claim

- **Learning styles.** Do not say the tutorial "suits visual learners" or adapts to styles. Pashler, McDaniel, Rohrer and Bjork (2008) found virtually no evidence that matching instruction to a preferred style improves learning `[V]`. Words plus pictures help most people; that is the multimedia principle.
- **The learning pyramid / cone of experience percentages** ("we remember 10% of what we read, 90% of what we do"). The figures have no traceable research basis. Letrud (2012) and Letrud and Hernes (2018) document this `[V]`. Do not use "learn by doing: 75% retention" or any similar number.
- **Attention-span numbers** ("8 seconds", "videos must be under 6 minutes"). No reliable source for the first was found; the second is a correlational finding about MOOC video watching (Guo, Kim and Rubin 2014 `[U]`), not a law of learning. "Short, learner-paced segments" is supportable; a number is not.
- **"Active learning is always better" / "discovery learning".** Section 10: activity without guidance is worse than direct instruction. Say "guided practice with feedback".
- **Gamification improves learning.** Not reviewed here. Points and badges are at best a motivation tool and at worst seductive details; make no learning claim for them.
- **Left-brain/right-brain, "digital natives learn differently", "people only use 10% of their brain".** None has support; none belongs in copy.
- **"Proven", "scientifically optimized", or a specific percentage improvement.** No study tested this tutorial. Honest wording: "built on well-replicated findings such as retrieval practice and explanatory feedback".
- **Effect sizes as promises.** A d of 0.5 in a lab study of undergraduates is not a prediction for adults on a phone.

## Where the evidence pulls in different directions

- **Guide first or struggle first?** Sections 8 and 10 favour guidance for novices; section 12 favours struggle for conceptual understanding. For a 10-minute session with beginners, guidance has the stronger and more general support. Resolution used here: guided, faded practice, with failure permitted and explained but not engineered.
- **Block or interleave?** Block the first exposures, interleave the final check.
- **More prompts or fewer?** Retrieval, prediction, self-explanation and comparison each help alone, but each costs time and at least one combination did worse (section 8). Budget per cook: one prediction before, one explanation after. More than that turns a simulator into a questionnaire.
- **Mascot: helpful or distracting?** Small positive effect at best, real coherence risk. Keep it useful and quiet.

## Highest-leverage changes, in order

1. Explain every cook result causally (what happened, why, what to change), tied to a point on the chart.
2. Fade guidance across the three cooks: wings mostly worked, ribs partly, tri-tip unaided.
3. One prediction before each cook, with the guess drawn on the timeline against the actual curve.
4. Label the chart directly (stall, wrap, target) and strip anything decorative from cook screens.
5. A side-by-side comparison of the three cooks, plus a clock-versus-probe contrast, to state the rule.
6. A final check made of new decisions, with cuts mixed and one unseen cut, each answer explained.
7. One opening guess question that the tutorial later returns to.
8. Cheap retry with the previous run visible; hints and basics skippable for people who know the material.

## How to check whether any of this worked

None of the above is verified for this tutorial until measured. Cheap checks, in rising order of effort: compare first-attempt and retry outcomes per cook; track which final-check items are missed (a commonly missed item points at a weak step, not a weak learner); ask five people to think aloud on a phone; and, best, ask the transfer question about an unseen cut a few days later.

## References

Status codes as defined above. URLs are where the record or text was found.

- Adesope, Trevisan, Sundararajan (2017). Rethinking the use of tests: a meta-analysis of practice testing. *Review of Educational Research* 87(3), 659-701. `[P]` https://journals.sagepub.com/doi/10.1177/1475725717695149 (secondary review quoting it)
- Alfieri, Brooks, Aldrich, Tenenbaum (2011). Does discovery-based instruction enhance learning? *Journal of Educational Psychology* 103(1), 1-18. `[V]` https://www.fisme.science.uu.nl/publicaties/literatuur/2011_alfieri_discovery_learning.pdf
- Alfieri, Nokes-Malach, Schunn (2013). Learning through case comparisons: a meta-analytic review. *Educational Psychologist* 48(2), 87-113. `[V]` https://www.lrdc.pitt.edu/Schunn/papers/ContrastingCasesMeta-AlfieriEtAl2013.pdf
- Barbieri et al. (2023). A meta-analysis of the worked examples effect on mathematics performance. *Educational Psychology Review* 35, 11. `[V, authors not confirmed]` https://link.springer.com/content/pdf/10.1007/s10648-023-09745-1.pdf
- Bisra, Liu, Nesbit, Salimi, Winne (2018). Inducing self-explanation: a meta-analysis. *Educational Psychology Review* 30, 703-725. `[P]` https://doi.org/10.1007/s10648-018-9434-x
- Brod (2021). Predicting as a learning strategy. *Psychonomic Bulletin & Review* 28, 1839-1847. `[V]` https://link.springer.com/10.3758/s13423-021-01904-1
- Brunmair, Richter (2019). Similarity matters: a meta-analysis of interleaved learning and its moderators. *Psychological Bulletin* 145(11), 1029-1052. `[V]` https://pubmed.ncbi.nlm.nih.gov/31556629/
- Carpenter, Toftness (2017). The effect of prequestions on learning from video presentations. *Journal of Applied Research in Memory and Cognition* 6(1), 104-109. `[V]` (cited in https://link.springer.com/10.1007/s10648-023-09814-5)
- Castro-Alonso, Wong, Adesope, Paas (2021). Effectiveness of multimedia pedagogical agents predicted by diverse theories: a meta-analysis. *Educational Psychology Review* 33(3), 989-1015. `[V; author list `[U]`]` https://repub.eur.nl/pub/133141
- Cepeda, Pashler, Vul, Wixted, Rohrer (2006). Distributed practice in verbal recall tasks. *Psychological Bulletin* 132(3), 354-380. `[U]`
- Crouch, Fagen, Callan, Mazur (2004). Classroom demonstrations: learning tools or entertainment? *American Journal of Physics* 72, 835-838. `[P]`
- D'Angelo, Rutstein, Harris, Bernard et al. (2014). *Simulations for STEM learning: systematic review and meta-analysis.* SRI Education. `[V]` https://www.sri.com/wp-content/uploads/2022/04/simulations-for-stem-learning-brief.pdf
- de Jong, van Joolingen (1998). Scientific discovery learning with computer simulations of conceptual domains. *Review of Educational Research* 68(2), 179-201. `[V citation only]`
- Dunlosky, Rawson, Marsh, Nathan, Willingham (2013). Improving students' learning with effective learning techniques. *Psychological Science in the Public Interest* 14(1), 4-58. `[V]` https://www.pubmed.gov/26173288/
- Fyfe et al. (2021). ManyClasses 1: assessing the generalizable effect of immediate feedback versus delayed feedback across many college classes. *Advances in Methods and Practices in Psychological Science* 4(3). `[V]` https://www.psychologicalscience.org/journals/ampps/25152459211027575/
- Gick, Holyoak (1983). Schema induction and analogical transfer. *Cognitive Psychology* 15, 1-38. `[P]`
- Ginns, Martin, Marsh (2013). Designing instructional text in a conversational style: a meta-analysis. *Educational Psychology Review* 25, 445-472. `[V; volume and pages `[U]`]` https://www.teachermagazine.com/au_en/articles/engaging-students-through-a-conversational-writing-style
- Guo, Kim, Rubin (2014). How video production affects student engagement. *ACM Learning @ Scale.* `[U]`
- Hattie, Timperley (2007). The power of feedback. *Review of Educational Research* 77(1), 81-112. `[V]` https://www.uky.edu/~gmswan3/575/Hattie_Timperly_2007.pdf
- Hmelo-Silver, Duncan, Chinn (2007). Scaffolding and achievement in problem-based and inquiry learning. *Educational Psychologist* 42(2), 99-107. `[V]` https://bibsonomy.org/bibtex/26b900b0d98149b52011cd1efb9827fe3/tobold
- Kalyuga, Ayres, Chandler, Sweller (2003). The expertise reversal effect. *Educational Psychologist* 38(1), 23-31. `[V]` (cited in https://d-nb.info/1398457086/34)
- Kirschner, Sweller, Clark (2006). Why minimal guidance during instruction does not work. *Educational Psychologist* 41(2), 75-86. `[V]` https://caseresources.hsph.harvard.edu/resource/why-minimal-guidance-during-instruction-does-not-work
- Kluger, DeNisi (1996). The effects of feedback interventions on performance. *Psychological Bulletin* 119(2), 254-284. `[P]` https://cris.huji.ac.il/en/publications/the-effects-of-feedback-interventions-on-performance-a-historical/
- Kulik, Kulik (1988). Timing of feedback and verbal learning. *Review of Educational Research* 58(1), 79-97. `[P]` https://www.ou.edu/memorylab/pdfs/SmithKimball_2010_LearningFromFeedback_ms.pdf (secondary)
- Lazonder, Harmsen (2016). Meta-analysis of inquiry-based learning: effects of guidance. *Review of Educational Research* 86(3), 681-718. `[P]` https://typeset.io/pdf/meta-analysis-of-inquiry-based-learning-effects-of-guidance-3qc3oxe7im.pdf
- Letrud (2012). A rebuttal of NTL Institute's learning pyramid. *Education* 133(1), 117-124. `[V; pages `[U]`]` https://en.wikipedia.org/wiki/Learning_pyramid (secondary)
- Letrud, Hernes (2018). Excavating the origins of the learning pyramid myths. *Cogent Education* 5(1). `[V]` https://informahealthcare.com/doi/abs/10.1080/2331186X.2018.1518638
- Mayer, Fiorella (2014). Principles for reducing extraneous processing in multimedia learning. In *The Cambridge Handbook of Multimedia Learning* (2nd ed.). `[V]` https://www.cambridge.org/core/books/abs/cambridge-handbook-of-multimedia-learning/principles-for-reducing-extraneous-processing-in-multimedia-learning/DB673D373DEADD27CEE7A6CBAA2A98EC
- Noetel et al. (2022). Multimedia design for learning: an overview of reviews with meta-meta-analysis. *Review of Educational Research* 92(3). `[V; issue `[U]`]`
- Pan, Carpenter (2023). Prequestioning and pretesting effects. *Educational Psychology Review* 35, article 97. `[V]` https://link.springer.com/10.1007/s10648-023-09814-5
- Pan, Rickard (2018). Transfer of test-enhanced learning: meta-analytic review and synthesis. *Psychological Bulletin* 144(7), 710-756. `[P]` https://sc-pan.github.io/pdf/PR_2018.pdf
- Pashler, McDaniel, Rohrer, Bjork (2008). Learning styles: concepts and evidence. *Psychological Science in the Public Interest* 9(3), 105-119. `[V]` https://pubmed.ncbi.nlm.nih.gov/26162104/
- Renkl, Atkinson (2003). Structuring the transition from example study to problem solving in cognitive skill acquisition. *Educational Psychologist* 38(1), 15-22. `[U]`
- Rey, Beege, Nebel, Wirzberger, Schmitt, Schneider (2019). A meta-analysis of the segmenting effect. *Educational Psychology Review* 31, 389-419. `[V]` https://is.mpg.de/publications/rey2018segmenting
- Richland, Kornell, Kao (2009). The pretesting effect: do unsuccessful retrieval attempts enhance learning? *Journal of Experimental Psychology: Applied* 15(3), 243-257. `[V]` https://learninglab.uchicago.edu/Pre-Testing_files/RichlandKornellKao.pdf
- Rittle-Johnson, Star (2007). Does comparing solution methods facilitate conceptual and procedural knowledge? *Journal of Educational Psychology* 99(3), 561-574. `[V; volume and pages `[U]`]`
- Rowland (2014). The effect of testing versus restudy on retention. *Psychological Bulletin* 140(6), 1432-1463. `[P]` https://pubmed.ncbi.nlm.nih.gov/25150680/
- Schmidt, Bjork (1992). New conceptualizations of practice. *Psychological Science* 3(4), 207-217. `[P]` https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/07/Schmidt_RBjork_1992.pdf
- Schneider, Beege, Nebel, Rey (2018). A meta-analysis of how signaling affects learning with media. *Educational Research Review* 23, 1-24. `[V citation only]`
- Schroeder, Adesope, Gilbert (2013). How effective are pedagogical agents for learning? *Journal of Educational Computing Research* 49(1), 1-39. `[V]` https://rex.libraries.wsu.edu/esploro/outputs/journalArticle/How-Effective-are-Pedagogical-Agents-for/99900601056901842
- Shute (2008). Focus on formative feedback. *Review of Educational Research* 78(1), 153-189. `[V]` https://myweb.fsu.edu/vshute/pdf/shute%202008_b.pdf
- Sinha, Kapur (2021). When problem solving followed by instruction works: evidence for productive failure. *Review of Educational Research* 91(5), 761-798. `[V]` https://research-collection.ethz.ch/handle/20.500.11850/492056 (related record)
- St. Hilaire, Chan, Ahn (2024). Guessing as a learning intervention: a meta-analytic review of the prequestion effect. *Psychonomic Bulletin & Review* 31, 411-441. `[V]` https://doi.org/10.3758/s13423-023-02353-8
- Sundararajan, Adesope (2020). Keep it coherent: a meta-analysis of the seductive details effect. *Educational Psychology Review* 32(3), 707-734. `[V]` https://news.wsu.edu/press-release/2020/03/19/seductive-details-inhibit-learning
- Szpunar, Khan, Schacter (2013). Interpolated memory tests reduce mind wandering and improve learning of online lectures. *PNAS* 110(16), 6313-6317. `[V]` https://pmc.ncbi.nlm.nih.gov/articles/PMC3631699
- Tetzlaff, Simonsmeier, Peters, Brod (2025). A cornerstone of adaptivity: a meta-analysis of the expertise reversal effect. *Learning and Instruction* 98, 102142. `[V]` https://d-nb.info/1398457086/34
- Van der Kleij, Feskens, Eggen (2015). Effects of feedback in a computer-based learning environment on students' learning outcomes: a meta-analysis. *Review of Educational Research* 85(4), 475-511. `[P]` https://research.utwente.nl/en/publications/effects-of-feedback-in-a-computer-based-assessment-for-learning/
- White, Gunstone (1992). *Probing Understanding.* Falmer Press. `[U]`
- Wisniewski, Zierer, Hattie (2020). The power of feedback revisited: a meta-analysis of educational feedback research. *Frontiers in Psychology* 10, 3087. `[V, full text opened]` https://pmc.ncbi.nlm.nih.gov/articles/PMC6987456
