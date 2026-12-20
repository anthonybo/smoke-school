# How learners respond to self-paced online instruction: research notes

Scope: what the research says about how people behave in online, self-paced lessons, and what that means for Smoke School (about 10 minutes, 6 steps, three simulated cooks, phone-first, no instructor, no account, no video). Companion to `pedagogy-principles.md` (learning-science evidence) and `guide-character.md` (mascot evidence); those are not repeated here.

**Source status tags**

- **[read]** the paper, its abstract page or an open full text was opened and the numbers checked there.
- **[search]** the citation and numbers come from search-result summaries of the paper or of pages quoting it. The paper exists; the exact figures were not checked against the full text.
- **[unverified]** could not be confirmed; treat as a lead only.
- **[on file]** already documented with its own status in `guide-character.md`.

**A caution that applies to every section.** Almost all of this research was done on multi-week courses, classrooms, or lab lessons with students. Nothing found studied a 10-minute, voluntary, hobby tutorial for adults. Directions of effect probably transfer; sizes probably do not.

---

## 0. Short version

| Topic | What holds up | Strength |
|---|---|---|
| Drop-off | Most people who start free online courses do not finish; shorter is better; intent matters | Strong (descriptive) |
| Doing vs reading | Practice with feedback predicts learning far better than reading or watching | Strong direction, size debated |
| Microlearning | Short segments help attention; "microlearning" as a branded method is weakly tested | Mixed |
| Motivation | Competence and autonomy support matter most; tangible rewards can backfire | Strong for SDT basics, mixed for gamification |
| Progress | Seeing early progress helps; slow early progress drives people away | Moderate, mostly from surveys and loyalty cards |
| Mascots | Small benefit at best; the feedback it carries does the work | Small, mixed |
| Learner control | Free navigation does not help novices on average; pacing control is fine | Moderate |
| Failure messages | Feedback about the task helps; feedback about the person can hurt | Strong average, high variance |
| Growth mindset wording | Effects are small and contested | Weak to mixed |
| Mobile | Works, but hard text is slower and sessions get interrupted | Moderate |
| UDL | A useful design checklist; outcome evidence is thin and criticised | Weak for outcomes |
| Andragogy | Reasonable assumptions; little experimental proof | Weak |
| Self-assessment | Learners misjudge what they know; effortful methods feel worse but teach more | Strong |

---

## 1. Engagement and drop-off

**Finding.** Completion of free, self-paced online courses is low and has not improved with time. Shorter courses and shorter segments keep more people. A learner's stated intent is one of the best predictors of finishing.

- **Jordan (2014)**, *IRRODL* 15(1), "Initial trends in enrolment and completion of massive open online courses." Completion was negatively correlated with course length and unrelated to university rank or enrolment size. A press summary gives about 6.5% completing; whether that is the paper's median is **[unverified]**. [search] https://www.irrodl.org/index.php/irrodl/article/view/1651
- **Reich & Ruipérez-Valiente (2019)**, *Science* 363(6423), 130-131, "The MOOC pivot." Most learners never return after the first year, and completion did not improve over six years. Press coverage reports 3.13% completion among all participants in 2017-18. [search] https://tsl.mit.edu/research/the-mooc-pivot/
- **Reich (2014)**, *EDUCAUSE Review*. In nine HarvardX courses, 19.5% of survey respondents who intended to complete did so, against 5.4% of those who did not intend to. [search] https://er.educause.edu/articles/2014/12/mooc-completion-and-retention-in-the-context-of-student-intent
- **Guo, Kim & Rubin (2014)**, *L@S '14*, pp. 41-50. 6.9 million video sessions, 862 videos, 127,839 students, four edX courses. The paper states "median engagement time is at most 6 minutes" whatever the video length. Viewers often got less than halfway through videos over 9 minutes. The share of sessions followed by an attempt at the practice problem fell with length: 56%, 48%, 43%, 41%, 31% across the 0-3, 3-6, 6-9, 9-12 and 12-40 minute buckets. [read] https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf
- **Kizilcec, Pérez-Sanagustín & Maldonado (2017)**, *Computers & Education* 104, 18-33. Self-reported goal setting and strategic planning predicted reaching personal course goals; help seeking was associated with lower attainment. [search] https://doi.org/10.1016/j.compedu.2016.10.001
- **Kizilcec, Reich et al. (2020)**, *PNAS* 117(26), 14900-14905. About a quarter of a million learners in 247 courses. Light-touch interventions (plan-making, value affirmation and others) did not produce the medium-to-large effects earlier studies reported. Some raised activity in the first weeks only. [search] https://pmc.ncbi.nlm.nih.gov/articles/PMC7334459

**Strength.** Strong as description (very large samples). Weak as causal advice: Guo et al. is observational, covers only maths and science courses, and measures watching time, which the authors call a necessary but not sufficient condition for learning.

**Boundary conditions.** These are video-led, multi-week courses. The "6 minutes" figure is about passive video, not interactive steps. Drop-off in a 10-minute tutorial has not been studied directly.

**For Smoke School.**
1. Treat each step as a segment with a budget of well under 6 minutes, and treat the passive part of any step (reading before the first decision) as the part most at risk. The longest uninterrupted reading stretch is the number to measure.
2. Put the practice immediately after the explanation it uses. In Guo et al. fewer people attempted the follow-up problem the longer the preceding video was.

---

## 2. Interactivity: doing beats reading and watching

**Finding.** Learners who do practice activities with feedback learn more than those who read or watch more. The ranking of activity types is roughly: producing something new > manipulating > receiving.

- **Chi & Wylie (2014)**, *Educational Psychologist* 49(4), 219-243, the ICAP framework. Four modes of engagement, predicted to order as Interactive > Constructive > Active > Passive. "Active" means manipulating material (selecting, dragging). "Constructive" means generating something not given (a prediction, an explanation). "Interactive" means dialogue with a partner. [search] https://education.asu.edu/lcl/publications/chi-m-t-h-wylie-r-2014-icap-framework-linking-cognitive-engagement-active-learning
  - Critique: a 2023 paper in *npj Science of Learning* questions whether visible behaviour is a reliable sign of the thinking behind it. [search] https://pmc.ncbi.nlm.nih.gov/articles/PMC10652002/
- **Koedinger, Kim, Jia, McLaughlin & Bier (2015)**, *L@S '15*, pp. 111-120, "Learning is not a spectator sport." In a psychology MOOC paired with interactive courseware, doing more activities predicted outcomes more strongly than reading or watching more. The university's release puts the ratio at about six times; that figure was not checked in the paper. The study is correlational, with statistical controls. [search] https://doi.org/10.1145/2724660.2724681
  - Later replications that test causality report the same direction, but they come mostly from courseware vendors' research groups. [search] https://research.vitalsource.com/publications/the-doer-effect-replicating-findings-that-doing-causes-learning
- **Freeman et al. (2014)**, *PNAS* 111(23), 8410-8415. Meta-analysis of 225 studies of undergraduate STEM classes. Active learning raised exam and concept-inventory scores by 0.47 SD. Failure rates were 21.8% with active learning and 33.8% with lecturing (odds ratio 1.95). [search] https://pmc.ncbi.nlm.nih.gov/articles/PMC4060654/
- **Szpunar, Khan & Schacter (2013)**, *PNAS* 110(16), 6313-6317. Short tests placed between segments of an online lecture reduced mind wandering and improved final test scores. One lecture, one topic. [search] https://pmc.ncbi.nlm.nih.gov/articles/PMC3631699

**Strength.** Strong for direction. Effect sizes vary: 0.47 SD is a classroom average with wide spread, and the "six times" figure is a ratio of regression weights, not an experiment.

**Boundary conditions.** Clicking is not automatically learning. In ICAP terms, moving a slider is "active"; saying what will happen and why is "constructive", and that is where the larger gains are predicted. Interaction that does not bear on the idea being taught adds load without benefit.

**For Smoke School.**
1. Before each simulated cook runs, ask for a prediction ("when will this hit 165?"), then show the result against it. That turns an active step into a constructive one at almost no cost.
2. Keep reading-only screens to the minimum needed for the next decision. Move anything else into the feedback that follows a decision, where it answers a question the learner now has.

---

## 3. Microlearning and short sessions

**Finding.** Short, focused segments are well supported by attention and cognitive-load research. "Microlearning" as a named method has a thin and uneven evidence base.

- **De Gagne et al. (2019)**, *JMIR Medical Education* 5(2), e13997, scoping review of 17 studies in health professions education. Most studies measured satisfaction or short-term knowledge. None reached the highest outcome level (results in practice), and the field lacked a shared definition. [search] https://pmc.ncbi.nlm.nih.gov/articles/PMC6683654
- Later reviews report large positive pooled effects, but from few studies with high heterogeneity and varying definitions. No well-controlled meta-analysis was found that separates "short" from "well designed" or from "spaced over days". [search; specific reviews unverified]
- Segmenting (learner-paced chunks) has stronger support: Mayer's segmenting principle, median d about 0.67. [on file, `guide-character.md`]

**Strength.** Mixed. Segmenting: moderate to strong. Microlearning as a package: weak.

**Boundary conditions.** Much of the claimed benefit of microlearning comes from spacing sessions over days and from retrieval practice, not from brevity. A single 10-minute sitting gets the segmenting benefit but not the spacing benefit.

**For Smoke School.**
1. Do not claim that being short makes the tutorial effective. Claim that each step is one idea, paced by the learner.
2. If there is ever a reason to bring people back (for example, a "before your first real cook" recap), that is where a spacing benefit could be had. Within one sitting, the final quiz reaching back to step 1 is the nearest substitute.

---

## 4. Motivation

### 4.1 Self-determination theory (autonomy, competence, relatedness)

- **Bureau, Howard, Chong & Guay (2022)**, *Review of Educational Research* 92(1), 46-72. Meta-analysis, 144 samples, about 79,000 students. Competence was the strongest predictor of self-determined motivation (relative weight 43%), then autonomy (35%), then relatedness (22%). Correlations with intrinsic motivation: competence .58, autonomy .57, relatedness .44. Correlational, school and university students. [read] https://pmc.ncbi.nlm.nih.gov/articles/PMC8935530
- **Deci, Koestner & Ryan (1999)**, *Psychological Bulletin* 125(6), 627-668. Meta-analysis of 128 experiments. Tangible rewards that depend on engaging, completing or performing reduced later free-choice interest (d = -0.40, -0.36, -0.28). The finding was disputed by Cameron and Pierce, who argued the harm is narrower. [search] https://pubmed.ncbi.nlm.nih.gov/10589297/

**Strength.** Strong that the three needs relate to motivation; moderate for causation; contested at the edges for rewards.

**For Smoke School.** Competence is the lever a solo tutorial can pull: make the learner's own decision visibly produce the good result. Autonomy means real choices with real consequences (pit temperature, when to pull), not cosmetic ones. Relatedness is mostly out of reach without other people; a mascot is a weak substitute.

### 4.2 Goals, progress indicators and the goal-gradient effect

- **Kivetz, Urminsky & Zheng (2006)**, *Journal of Marketing Research* 43, 39-58. People speed up as they near a reward (coffee cards, song ratings). A 12-stamp card with two stamps pre-filled produced faster completion than a 10-stamp card needing the same purchases. [search] https://business.columbia.edu/sites/default/files-efs/pubfiles/1200/goalgradient.pdf
- **Nunes & Drèze (2006)**, *Journal of Consumer Research* 32(4), 504-512, the endowed progress effect. Car-wash cards with a head start were redeemed by 34% of customers against 19%. [search] https://ideas.repec.org/a/oup/jconrs/v32y2006i4p504-512.html
- **Villar, Callegaro & Yang (2013)**, *Social Science Computer Review*, meta-analysis of 32 web-survey experiments. A constant-speed progress bar did not reduce drop-off. Bars that moved fast early reduced it; bars that moved slowly early increased it. [search] https://openaccess.city.ac.uk/id/eprint/14427/

**Strength.** Moderate. None of these studies is about learning; they are about purchases and surveys.

**Boundary conditions.** A deliberately misleading progress bar is a dark pattern. The honest lesson is about ordering: make the first step short so that true progress is fast early.

**For Smoke School.**
1. Keep step 1 the shortest step, so the first tab completes within a minute or two and five of six remain instead of six of six.
2. Near the end, say how little is left in words ("One step left: the quiz, 5 questions").

### 4.3 Gamification (points, badges, streaks, leaderboards)

- **Sailer & Homner (2020)**, *Educational Psychology Review* 32(1), 77-112. Meta-analysis. Small positive effects: cognitive g = .49 (k = 19), motivational g = .36 (k = 16). Only the cognitive effect stayed stable when limited to rigorous studies. [search] https://link.springer.com/article/10.1007/s10648-019-09498-w
- **Hanus & Fox (2015)**, *Computers & Education* 80, 152-161. A course with badges and a leaderboard ended with lower motivation, satisfaction and final exam scores than the same course without them (71 students, one semester). [search] https://doi.org/10.1016/j.compedu.2014.08.019 (DOI unverified)
- **Kyewski & Krämer (2018)**, *Computers & Education* 118, 25-37. Field experiment in an online course: badges neither raised nor lowered motivation, activity or grades. [search] https://doi.org/10.1016/j.compedu.2017.11.006
- Streaks: no controlled study of streaks and learning outcomes was found. [unverified either way]

**Strength.** Mixed. Positive on average, with clear null and negative cases, and the average pools very different designs.

**Boundary conditions.** Harm shows up when rewards feel controlling, when rankings expose low performers, and when the task was already interesting. Benefits are more likely when the game element carries information about competence.

**For Smoke School.**
1. Skip points, streaks and leaderboards. A 10-minute tutorial has no return visits for a streak to protect, and the cooks are already the interesting part.
2. If a completion mark is shown, tie it to what was learned ("Pulled at 203, probe tender") instead of an abstract badge.

---

## 5. Pedagogical agents, mascots and conversational tone

Detailed evidence is in `guide-character.md`. Summary of what bears on learner response:

- Conversational wording ("your", "you") is among the better supported of Mayer's social-cue principles in his own lab's tests, with the stated limit that it may not hold for experienced learners or long lessons. [on file]
- Meta-analyses of on-screen agents find small effects: Schroeder, Adesope & Gilbert (2013), 43 studies, small but significant, larger for school pupils than adults, and larger for text than narration; Castro-Alonso et al. (2021), g+ = 0.20, 2D agents 0.38 against 3D 0.11. [on file]
- The persona effect (Lester et al., 1997) shows agents are liked. It had no agent-free control, so it does not show that agents improve learning. [on file]
- Agents distract when they are decorative: a static picture of the speaker (image principle d = 0.19, 3 of 7 tests negative), idle motion, jokes and trivia (seductive details), or a bubble placed far from what it describes. [on file]

**Strength.** Small and mixed for the character itself; moderate to strong for conversational tone and for keeping hints next to the thing they describe.

**For Smoke School.**
1. Let the mascot speak in second person, in one or two short sentences, next to the control or chart point it is about, and mainly after an error or on request.
2. Any mascot line that does not help the next decision is a candidate for removal. Silence is a valid state.

---

## 6. Learner control and pacing

**Finding.** Giving novices free choice of what to study and in what order does not improve learning on average. Letting learners control pace (when to continue) is supported. Guidance helps beginners most and can get in the way of people who already know the material.

- **Karich, Burns & Maki (2014)**, *Review of Educational Research*, updated meta-analysis of learner control in educational technology (18 studies, 29 effects). Overall effect near zero; a secondary source quotes g = 0.05. [search; figure secondhand] https://experts.umn.edu/en/publications/updated-meta-analysis-of-learner-control-within-educational-techn
- **Kirschner, Sweller & Clark (2006)**, *Educational Psychologist* 41(2), 75-86. Argues that controlled studies favour strong guidance for novice and intermediate learners. A position paper, and disputed by advocates of inquiry learning. [search]
- **Kalyuga (2007)**, *Educational Psychology Review*, the expertise reversal effect: support that helps novices can slow people with prior knowledge. [search] https://doi.org/10.1007/s10648-007-9054-3
- **Sinha & Kapur (2021)**, *Review of Educational Research* 91(5), 761-798. Meta-analysis, 53 studies. Attempting a problem before instruction beat instruction first for conceptual understanding and transfer, but not for procedural learning, and only when the later instruction built on learners' attempts. The pooled effect size was not verified. [search] https://doi.org/10.3102/00346543211019105

**Strength.** Moderate. The near-zero average for learner control hides variation by age, subject and outcome.

**Boundary conditions.** "Control" covers pace, order, content and help. Pace control is safe. Order and content control are the risky ones for beginners. The productive-failure result is not a licence for unguided discovery: it depends on the explanation that follows.

**For Smoke School.**
1. Default to a guided order (basics, wings, ribs, tri-tip, slicing, quiz) with the learner in charge of pace and free to go back. Tabs for later steps can stay visible, with a plain note that the steps build on each other, so that someone with experience is not trapped.
2. The simulated cooks are already "try first, then explain". The evidence says the explanation afterwards must refer to what the learner actually chose ("You pulled at 185. Here is what the collagen had not yet done"), not a generic paragraph.

---

## 7. Error tolerance, failure messages and growth-mindset wording

**Finding.** Feedback improves learning on average, but a large minority of feedback makes things worse. The dividing line is where it points attention: at the task and the next move (helps) or at the person (hurts). Growth-mindset wording has much weaker support than its popularity suggests.

- **Kluger & DeNisi (1996)**, *Psychological Bulletin* 119, 254-284. Meta-analysis, 607 effect sizes. Average d = .41, but more than a third of feedback interventions reduced performance. Effectiveness fell as feedback drew attention toward the self and away from the task. [search] https://cris.huji.ac.il/en/publications/the-effects-of-feedback-interventions-on-performance-a-historical/
- **Wisniewski, Zierer & Hattie (2020)**, *Frontiers in Psychology* 10:3087. Meta-analysis, 435 studies. d = 0.48 with high heterogeneity; feedback carrying more information (what, why, what next) worked better than right/wrong or praise and reward. [search] https://www.frontiersin.org/articles/10.3389/fpsyg.2019.03087/full
- **Sisk, Burgoyne, Sun, Butler & Macnamara (2018)**, *Psychological Science* 29(4), 549-571. Two meta-analyses; the intervention one (k = 43, N = 57,155) found weak overall effects. A commonly quoted d = 0.08 could not be confirmed. [search; figure unverified] https://journals.sagepub.com/doi/abs/10.1177/0956797617739704
- **Macnamara & Burgoyne (2023)**, *Psychological Bulletin* 149(3-4), 242-258. Concludes that apparent benefits of mindset interventions may reflect weak designs and bias; a secondary source reports d = 0.05 overall and 0.02 in the best studies. A companion meta-analysis (Burnette et al., 2023) reads the same field more favourably, stressing that effects vary by group. [search] https://pmc.ncbi.nlm.nih.gov/articles/PMC10495100/
- **Yeager et al. (2019)**, *Nature* 573, 364-369. Pre-registered national experiment, 12,490 US ninth graders, two 25-minute online sessions. Lower-achieving students gained 0.10 grade points (standardised 0.11); higher achievers gained nothing; effects depended on school context. [read] https://pmc.ncbi.nlm.nih.gov/articles/PMC6786290

**Strength.** Strong that feedback content matters and that person-directed feedback is risky. Weak to mixed for growth-mindset effects: the best study shows a real but small effect in struggling teenagers over a school year, which says little about one line of copy shown to an adult hobbyist.

**Boundary conditions.** No study was found on the wording of failure messages in short adult tutorials. The advice below rests on the feedback meta-analyses, not on mindset research.

**For Smoke School.**
1. A bad cook result should name the cause and the fix in terms of the task: what the meat's internal temperature was, what that means, and what to change. No comment on the learner ("Nice try!", "You're a natural!") and no mindset slogans. Then offer an immediate retry with the earlier choice still visible.
2. Make failure cheap and expected: say up front that the first cook usually goes wrong and that nothing is scored. Low stakes are a design fact here, so state it once and plainly.

---

## 8. Mobile learning

**Finding.** Learning on phones works, with moderate average benefits in the literature, but dense text is slower to read on a small screen and phone sessions are prone to interruption.

- **Sung, Chang & Liu (2016)**, *Computers & Education* 94, 252-275. Meta-analysis of 110 studies (1993-2013): mean effect 0.523 for using mobile devices in teaching. Mostly school settings and devices used inside a taught course. [search] https://doi.org/10.1016/j.compedu.2015.11.008 (DOI unverified)
- **Nielsen Norman Group (2016)**, "Reading content on mobile devices." 276 participants. Comprehension on phone and computer was similar for easy text; readers slowed on hard text on mobile. The device-by-difficulty interaction was only marginal (p = .10), and the authors call for more research. An earlier study (Singh et al., 2011) found much worse mobile comprehension using very hard text. Industry research, not peer reviewed. [search] https://www.nngroup.com/articles/mobile-content/
- **Delgado, Vargas, Ackerman & Salmerón (2018)**, *Educational Research Review* 25. Meta-analysis, about 171,000 participants: reading comprehension slightly lower on screens than paper (g = -0.21), mainly for expository text and under time pressure. Few of the studies used handheld devices. [search] https://www.uv.es/lasalgon/papers/Delgado%202018%20dont%20throw%20away%20your%20printed%20books.pdf
- **Stothart, Mitchum & Yehnert (2015)**, *JEP: Human Perception and Performance* 41(4), 893-897. Just receiving a phone notification, without answering, harmed performance on a sustained-attention task (166 students, lab task, not a learning measure). [search] https://www.psychologicalscience.org/news/motr/youre-distracted-even-when-you-ignore-that-text.html

**Strength.** Moderate overall. The mobile-learning meta-analysis mixes very different uses. The reading studies point the same way but with small or marginal effects.

**Boundary conditions.** Touch targets and gesture alternatives are covered by WCAG (target size, pointer gestures, dragging alternatives); they are standards, not learning research.

**For Smoke School.**
1. Write for a slow reader on a small screen: one idea per screen, short sentences, the number that matters in the sentence instead of in a table that needs sideways scrolling.
2. Assume the session will be interrupted. Restore the exact state on return (step, choices, where the cook timeline was) and make the first thing on screen say where the learner is.

---

## 9. Accessibility and Universal Design for Learning

**Finding.** UDL is a design framework from CAST built on three principles: multiple means of engagement, of representation, and of action and expression. It is widely adopted and is a useful prompt list. Evidence that applying it improves learning outcomes is thin, and it has been criticised.

- **CAST (2024)**, UDL Guidelines 3.0, released July 2024, with more emphasis on identity, belonging and learner-facing wording. [search] https://udlguidelines.cast.org/
- **Capp (2017)**, *International Journal of Inclusive Education* 21(8), 791-807. Meta-analysis of 18 studies: UDL improved the learning process, but an effect on educational outcomes had not been shown. [search] https://doi.org/10.1080/13603116.2017.1325074
- **Almeqdad et al. (2023)**, *Cogent Education*. A later meta-analysis reports a very large pooled effect with considerable heterogeneity, drawn mainly from one-group designs. That design cannot separate UDL from ordinary improvement over time. [search] https://doi.org/10.1080/2331186X.2023.2218191
- **Boysen (2021)**, *Scholarship of Teaching and Learning in Psychology*, "Lessons (not) learned." Argues UDL shares weaknesses with learning-styles theory: emphasis on individual differences over general principles, and appeals to neuroscience that outrun the evidence. Volume and pages not confirmed; content known only from secondary summaries. [search]

**Strength.** Weak for outcomes. Strong, separately, for specific practices that UDL happens to include and that have their own evidence or legal standing (text alternatives, captions, keyboard access).

**Boundary conditions.** "Offer choices of format" is not the same as "match format to a learning style"; the second has no good support. Extra formats also cost attention if all are shown at once.

**For Smoke School.**
1. Use UDL as a checklist, and justify each item by WCAG or by a learning finding, not by UDL itself. The clear wins: the cook chart also available as text or a short table; every slider operable by keyboard and by typed value; meaning never carried by colour alone; reduced-motion respected.
2. Offer a second route where it is cheap and does not clutter: for example a "show me the numbers" toggle beside the chart, closed by default.

---

## 10. Adult learners (andragogy)

**Finding.** Knowles's assumptions are that adults are self-directing, bring experience, learn when they have a need, prefer problems to subjects, and are driven by internal motives and immediate use. They are sensible and widely used. They are not well tested.

- **Rachal (2002)**, *Adult Education Quarterly* 52(3), 210-227, "Andragogy's detectives." After three decades the empirical literature on whether andragogy works was inconclusive, partly because studies defined it differently. [search] https://aquila.usm.edu/fac_pubs/3602
- **Merriam (2001)**, *New Directions for Adult and Continuing Education* 89, 3-13. Presents andragogy as a set of assumptions about adult learners more than a tested theory. Read only through secondary descriptions. [search]

**Strength.** Weak as theory. Individual pieces overlap with better-evidenced ideas: relevance and choice (self-determination theory, section 4.1) and problem-centred practice (section 2).

**Boundary conditions.** Being adult does not make someone a self-directed learner in a new domain. A beginner at smoking meat is a novice, and section 6 applies whatever their age.

**For Smoke School.**
1. Open with the problem the learner has (dry brisket, rubbery skin, not knowing when it is done) instead of with definitions, and frame every step by what they will do at the grill this weekend.
2. Respect existing knowledge without assuming it: let confident learners move fast through the basics, and do not make the basics a gate.

---

## 11. Confidence, metacognition and takeaways

**Finding.** Learners are poor judges of what they have learned. Easy, fluent material feels like learning; effortful practice feels worse and teaches more. Overconfident learners stop too soon.

- **Koriat & Bjork (2005)**, *JEP: Learning, Memory, and Cognition* 31(2), 187-194. Judging your knowledge while the answer is in view inflates confidence (foresight bias). [search] https://cris.haifa.ac.il/en/publications/illusions-of-competence-in-monitoring-ones-knowledge-during-study/
- **Bjork, Dunlosky & Kornell (2013)**, *Annual Review of Psychology* 64, 417-444. Review: judgments of learning follow current ease and fluency, which are unreliable guides. [search] https://pubmed.ncbi.nlm.nih.gov/23020639/
- **Deslauriers et al. (2019)**, *PNAS* 116(39), 19251-19257. Randomised, university physics. Students in active sessions scored higher but rated their own learning lower than students who heard a polished lecture. [search] https://pubmed.ncbi.nlm.nih.gov/31484770/
- **Kruger & Dunning (1999)**, *JPSP*. Bottom-quartile performers scored at the 12th percentile and estimated the 62nd. Later papers argue part of the pattern is a statistical artefact; the size of the true effect is disputed. [search] https://pubmed.ncbi.nlm.nih.gov/10626367/
- **Dunlosky & Rawson (2012)**, *Learning and Instruction* 22, 271-280. Overconfident learners stopped studying early and retained less. Known here only through later papers that cite it. [search]

**Strength.** Strong for the general finding (many labs, many tasks). The Dunning-Kruger magnitude is contested. No direct evidence was found on confidence ratings or end-of-lesson summaries in tutorials this short; the applications below are inferences.

**Boundary conditions.** Asking for a confidence rating helps only if the learner then sees how it compared with the result. A summary that is read passively is the weakest form of takeaway; recalling the points first and then checking them is stronger (retrieval practice, in `pedagogy-principles.md`).

**For Smoke School.**
1. Expect the tutorial to feel harder than a video and plan for it. A learner who fails the first cook may conclude they are learning nothing, when the opposite is true. One sentence after the first failure ("Getting it wrong here is how the rule sticks") is justified by Deslauriers et al.
2. Ask for the judgment before the reveal: "How sure are you it's done?" then show the internal temperature. The gap between confidence and the thermometer is the tutorial's main idea made personal: feel and time mislead, temperature does not.
3. End with takeaways the learner produces. Ask the quiz questions first, then show a three-line summary card they can keep (target temperatures and "cook to temperature, not time"), instead of a summary they only read.

---

## 12. Recommendations ranked by leverage

Ranked by strength of evidence multiplied by how directly it applies here.

1. **Get to the first real decision fast and keep reading short.** (Sections 1, 2.) Strongest evidence, most direct fit.
2. **Add a prediction before each cook runs, and compare it with the outcome.** (Sections 2, 11.) Turns watching a simulation into constructing an answer and exposes miscalibration.
3. **Write failure feedback about the cook, never about the cook's owner; then offer an instant retry.** (Section 7.) Drop mindset slogans and generic praise.
4. **Guided order by default, learner-controlled pace, free movement backwards, no hard gates.** (Section 6, 10.)
5. **Make early progress fast and honest; say what is left near the end; no points, streaks or leaderboards.** (Section 4.)
6. **Mascot speaks rarely, briefly, in second person, beside the thing it refers to.** (Section 5.)
7. **Design for an interrupted phone session: one idea per screen and exact state restore.** (Section 8.)
8. **Close with retrieval and a keepable summary tied to the learner's next real cook.** (Sections 10, 11.)

Things the evidence does **not** support claiming: that the tutorial works because it is short; that the mascot improves learning; that growth-mindset wording improves persistence; that UDL compliance improves outcomes. Each may be harmless or helpful, but none is established.

## 13. What would verify any of this for Smoke School

None of the above has been measured on this tutorial. Cheap checks, in order of value:

- Per-step drop-off (where sessions end) and time before the first decision in each step.
- Share of learners who retry a failed cook, and whether the second attempt is better.
- Prediction or confidence against outcome on cook 1 versus cook 3: does calibration improve?
- Final-quiz score on the pull-temperature questions, compared between people who skipped ahead and people who followed the guided order.

Five to eight usability sessions on a phone, watching where people stop reading, would test most of sections 1, 5 and 8 faster than any analytics.
