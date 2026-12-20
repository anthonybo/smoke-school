// Learner-facing words for the final step. Every number is read from the simulator or its plan constants
// (docs/research/method.md); nothing here is typed in by hand that the lesson computes elsewhere.
import { CUTS } from "@/lib/sim/cuts";
import { formatDuration, formatTemp } from "@/lib/sim/format";
import {
  RIBS_DONE_F,
  RIBS_WRAP_AT_F,
  RIBS_WRAP_MINUTES,
  TRI_TIP_METHOD_PULL_F,
  TRI_TIP_PIT_F,
  TRI_TIP_SEAR_PIT_F,
  WINGS_HOT_F,
  WINGS_LOW_F,
  WINGS_PULL_F,
  WINGS_SWITCH_MINUTE,
  type WingPlanId,
} from "@/lib/sim/plans";
import { RIBS_LESSON, triTipAfterWait, triTipCarryoverF } from "@/lib/sim/review";
import type { CutId, WrapKind } from "@/lib/sim/types";
import type { OpeningGuess } from "@/lib/progress/types";

export interface QuizOption {
  id: string;
  label: string;
  /** Why this choice works, or what would happen at the grill. Shown and announced when it is picked. */
  explain: string;
}

export interface QuizQuestion {
  id: string;
  /** The cut on the grate, shown as a tag so the mix of cuts is visible. */
  cut: string;
  /** A situation at the grill that ends in a decision. */
  prompt: string;
  options: QuizOption[];
  /** The option the method would pick. */
  answer: string;
}

const tip = CUTS["tri-tip"];
const carry = triTipCarryoverF();
const WAIT_MINUTES = 20;
const waitedF = triTipAfterWait(TRI_TIP_METHOD_PULL_F, WAIT_MINUTES);
const tipGoal = `${tip.targets.idealF[0]}–${tip.targets.idealF[1]}°F`;
const tipGoalMid = TRI_TIP_METHOD_PULL_F + carry;

export const QUESTIONS: QuizQuestion[] = [
  {
    id: "clock",
    cut: "Ribs",
    prompt: `The recipe said 5 hours. At 5 hours your ribs read 185°F and the rack bends but doesn't crack. What now?`,
    options: [
      {
        id: "time",
        label: "Pull them. Five hours is up",
        explain: `They'd come off short of ready: the rack isn't cracking yet. The recipe's time is an estimate. The probe and the bend are the measurement.`,
      },
      {
        id: "keep",
        label: `Keep cooking and check again near ${formatTemp(RIBS_DONE_F)}`,
        explain: `The clock was only an estimate. Ribs are ready around ${formatTemp(RIBS_DONE_F)}, when the rack bends and cracks.`,
      },
      {
        id: "safe",
        label: `Pull them. They passed ${formatTemp(CUTS.ribs.targets.safeF)} long ago`,
        explain: `Safe, yes. But ${formatTemp(CUTS.ribs.targets.safeF)} is the safety number, not the ready number. Ribs turn tender around ${formatTemp(RIBS_DONE_F)}.`,
      },
    ],
    answer: "keep",
  },
  {
    id: "carryover",
    cut: "Tri-tip",
    prompt: `You want tri-tip medium-rare, ${tipGoal}, after a hard sear. The probe reads ${formatTemp(TRI_TIP_METHOD_PULL_F)} and the recipe says ${WAIT_MINUTES} more minutes. What now?`,
    options: [
      {
        id: "pull",
        label: "Pull it now, then sear",
        explain: `The sear and rest add about ${carry}°F, so ${formatTemp(TRI_TIP_METHOD_PULL_F)} lands near ${formatTemp(tipGoalMid)}. The probe outranks the recipe.`,
      },
      {
        id: "wait",
        label: `Give it the ${WAIT_MINUTES} minutes`,
        explain: `In ${WAIT_MINUTES} minutes the probe reads about ${formatTemp(waitedF)}, and the sear carries that to about ${formatTemp(waitedF + carry)}. Past medium-rare.`,
      },
      {
        id: "target",
        label: `Wait for ${formatTemp(tipGoalMid)}, then sear`,
        explain: `Pulled at ${formatTemp(tipGoalMid)}, the sear and rest carry it to about ${formatTemp(tipGoalMid + carry)}. Pull early and let carryover finish it.`,
      },
    ],
    answer: "pull",
  },
  {
    id: "shoulder",
    cut: "New cut: pork shoulder",
    prompt: `You haven't cooked this one here. A pork shoulder has read 160°F for two hours, and the pit is steady at 250°F. What now?`,
    options: [
      {
        id: "spray",
        label: "Open the lid and spray it down",
        explain: `A wet surface keeps evaporating, and evaporation is what holds the temperature flat. The stall gets longer.`,
      },
      {
        id: "pull",
        label: "Pull it. It has stopped cooking",
        explain: `Flat isn't finished. The surface is sweating and cooling itself, and the pit is steady, so it will climb again.`,
      },
      {
        id: "wrap",
        label: "Wrap it tight, or wait it out",
        explain: `It's the stall, the same one your ribs hit. Big cuts sit in it for hours. A wrap stops the sweating; waiting works too.`,
      },
    ],
    answer: "wrap",
  },
  {
    id: "skin",
    cut: "Wings",
    prompt: `Wings at ${formatTemp(WINGS_LOW_F)} the whole way. The probe reads ${formatTemp(CUTS.wings.targets.safeF)}, but the skin is rubbery. What now?`,
    options: [
      {
        id: "hot",
        label: `Raise the grill to ${formatTemp(WINGS_HOT_F)} and pull at ${formatTemp(WINGS_PULL_F)}`,
        explain: `High heat renders the fat under the skin. ${formatTemp(WINGS_PULL_F)} is the texture target; ${formatTemp(CUTS.wings.targets.safeF)} was only the safe minimum.`,
      },
      {
        id: "serve",
        label: `Serve them. ${formatTemp(CUTS.wings.targets.safeF)} is the number`,
        explain: `Safe to eat, yes. But ${formatTemp(CUTS.wings.targets.safeF)} is the safety number. The skin needs high heat to render, so it stays rubbery.`,
      },
      {
        id: "longer",
        label: `Leave them at ${formatTemp(WINGS_LOW_F)} until ${formatTemp(WINGS_PULL_F)}`,
        explain: `They reach ${formatTemp(WINGS_PULL_F)} and the skin is still rubbery. Low heat alone doesn't render it.`,
      },
    ],
    answer: "hot",
  },
];

const WRAP_WORDS: Record<WrapKind, string> = { foil: "foil wrap", paper: "butcher paper", none: "no wrap" };
const GUESS_WORDS: Record<OpeningGuess, string> = {
  minutes: "a few minutes",
  "half-hour": "about half an hour",
  "hour-plus": "an hour or more",
};
const CUT_WORDS: Record<CutId, string> = { wings: "Wings", ribs: "Ribs", "tri-tip": "Tri-tip" };

export const ribsSetting = (pitF: number, wrap: WrapKind) => `${formatTemp(pitF)}, ${WRAP_WORDS[wrap]}`;

export const quizText = {
  /** The tag in front of an option's explanation: about the cook, not the person. */
  tag: { best: "This works", other: "What would happen" },
  count: (answered: number, total: number) => `${answered} of ${total} answered`,
  pip: "Answer all four and I'll lay your three cooks side by side.",
  /** Pip's closing line, by how many answers match the method. */
  closing: (best: number, total: number) =>
    best === total
      ? "Four calls, and the probe made every one. Your cooks are below."
      : `${total - best} worth another look: the why is under each. Your cooks are below.`,
  revealed: "All four answered. Your first guess, your three cooks and a card to keep are below.",

  guess: {
    title: "Back to your first guess",
    question: "Two cooks follow the same 5-hour rib recipe. How far apart can they finish?",
    guessed: (guess: OpeningGuess) => `You guessed ${GUESS_WORDS[guess]}.`,
    answerLabel: "In this simulator",
    apart: (minutes: number) => `${formatDuration(minutes)} apart`,
    answer: (answer: OpeningGuess) => `So: ${GUESS_WORDS[answer]}.`,
    same: `Same ribs, same finish at ${formatTemp(RIBS_DONE_F)}. Only the pit setting and the wrap changed.`,
    fastest: "Fastest",
    slowest: "Slowest",
    yours: "Your cook",
    lesson: "A recipe's time is one point in that range. The probe tells you where your cook is.",
  },

  cooks: {
    title: "Three cooks, three clocks, one rule",
    own: "Your cook",
    plan: "The lesson's plan",
    planNote: "Dashed line: a cook you skipped, drawn as the plan the lesson teaches.",
    cut: CUT_WORDS,
    wings: (plan: WingPlanId) =>
      plan === "low"
        ? `${formatTemp(WINGS_LOW_F)} the whole way`
        : `${formatTemp(WINGS_LOW_F)}, then ${formatTemp(WINGS_HOT_F)}`,
    ribs: ribsSetting,
    triTip: () => `${formatTemp(TRI_TIP_PIT_F)}, then a hard sear`,
    took: "Took",
    endedBy: "Ended by",
    onProbe: "on the probe",
    timedOut: (f: number) => `Never got there: stopped at ${formatTemp(f)}`,
    chartLabel: "Internal °F over time, one scale for all three",
    rule: (times: string[]) =>
      `${times.join(", ")}. Three different clocks, and no clock ended any of them. A temperature did.`,
  },

  card: {
    title: "Cook to temperature, not time",
    kicker: "A card for your next cook",
    sub: "The recipe's time is an estimate. The probe is the measurement.",
    columns: { pit: "Set the pit", pull: "Pull at", done: "Done when" },
    rows: [
      {
        cut: CUT_WORDS.wings,
        pit: `${formatTemp(WINGS_LOW_F)} for ${WINGS_SWITCH_MINUTE} min, then ${formatTemp(WINGS_HOT_F)}`,
        pull: `${formatTemp(WINGS_PULL_F)} in the biggest piece`,
        done: "The skin is crisp, not rubbery",
      },
      {
        cut: CUT_WORDS.ribs,
        pit: `${formatTemp(RIBS_LESSON.pitF)}. Wrap in foil at ${formatTemp(RIBS_WRAP_AT_F)} for about ${formatDuration(RIBS_WRAP_MINUTES).replace(" ", "\u00a0")}`,
        pull: `About ${formatTemp(RIBS_DONE_F)} between the bones`,
        done: "The rack bends and cracks",
      },
      {
        cut: CUT_WORDS["tri-tip"],
        pit: `${formatTemp(TRI_TIP_PIT_F)}, then sear at 450–${formatTemp(TRI_TIP_SEAR_PIT_F)}`,
        pull: `${formatTemp(TRI_TIP_METHOD_PULL_F)}, before the sear`,
        done: `${tipGoal} after the sear and rest. Slice across the grain`,
      },
    ],
    safe: `USDA safe minimums: ${formatTemp(CUTS.wings.targets.safeF)} for poultry; ${formatTemp(tip.targets.safeF)} plus a 3-minute rest for whole beef and pork. Medium-rare tri-tip is below that.`,
    next: "Next cook",
    nextHint: "What, and when",
    print: "Print this card",
    again: "Cook the ribs again",
    startOver: "Start over",
  },
};
