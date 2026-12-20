// Learner-facing words for the three cooks. Numbers come from docs/research/method.md, or are passed in
// from the simulator. Pip's guidance fades across the cooks: wings says what to do, ribs hints, tri-tip
// states only the goal.
import { formatDuration, formatTemp } from "@/lib/sim/format";
import type { TriTipGuessId, WingsGuessId } from "@/lib/sim/guess";
import type { WingPlanId } from "@/lib/sim/plans";
import type { WrapKind } from "@/lib/sim/types";

/** Label for the large internal-temperature readout under the grill on narrower screens. */
export const insideLabel = "Inside the meat (Pip)";

/** The tag on a cook's result card: an outcome word, not a score (PRODUCT.md: no scores, no empty praise). */
export const feedbackToneWord = { good: "Result", close: "Close", off: "Try again" } as const;

/** Words every cook step shares. */
export const cookText = {
  start: "Start the cook",
  again: "Cook it again",
  cooking: "Cooking…",
  started: "Cook started.",
  finished: (verdict: string) => `Cook finished: ${verdict}.`,
  result: { why: "Why", next: "Try next", onTo: (step: string) => `On to ${step}` },
  /** The options of one step, side by side on the result card. */
  compare: {
    heading: "Which way is best?",
    pick: "The method's pick",
    current: "This cook",
    notCooked: "Not cooked yet",
  },
  /** The cook's numbers, in a drawer. */
  data: {
    show: "Show the numbers",
    title: "The numbers",
    close: "Close",
    caption: "Pit and internal temperature during the cook",
    region: "Cook data table",
    columns: { time: "Time", pit: "Pit", internal: "Internal", event: "What happened" },
    events: {
      "pit-change": "Grill turned up",
      "stall-start": "Stall starts",
      "stall-end": "Stall ends",
      wrap: "Wrapped",
      unwrap: "Unwrapped",
      pull: "Pulled",
    },
  },
};

export const ribsText = {
  wrapLegend: "Wrap at the stall",
  wraps: { foil: "Foil", paper: "Paper", none: "No wrap" } satisfies Record<WrapKind, string>,
  /** Which wrap the method uses, and what the others trade (docs/research/method.md). */
  pick: "Foil is fastest through the stall. Paper keeps more bark and takes longer. No wrap keeps the most bark and takes longest.",
  stallBand: "STALL 150–170°F",
  stallBandShort: "STALL",
  intro: "Ribs stall around 150–170°F. A wrap changes how long.",
  needWrap: "Pick a wrap first: foil, paper or none.",
  /** The Start button until a wrap is picked. */
  pickWrap: "Pick a wrap above",
  chartIdle: "Dashed line: the plan. The solid curve draws as the ribs cook.",
  chartRepeat: "Dotted line: your last cook. The solid curve draws as the ribs cook.",
  doneMark: "Check bend ~200°F",
  safeMark: "USDA 145°F + 3 min rest",
  safeMarkShort: "USDA 145°F",
  climbing: "Climbing. Watch my number.",
  stall: "Barely climbing? That's the stall. The meat is sweating.",
  wrapped: "Wrapped. Less sweating, so it climbs again.",
  grillLabel: "Pellet grill with the lid open, a rack of baby back ribs on the grate, and Pip the thermometer on the hopper with his probes in the ribs",
  idleLabel: "Pellet grill preheating with the lid open and an empty grate; Pip the thermometer waits on the hopper with his probes coiled",
};

export const triTipText = {
  pullLegend: "Pull it at",
  pullOption: (f: number) => formatTemp(f),
  /** Which pull the method uses (docs/research/method.md: 110–115°F). */
  pick: "Pull about 20°F under the temperature you want to eat it at. The sear and rest add the rest.",
  usdaMark: "USDA 145°F",
  targetMark: "Medium-rare ~132°F",
  targetMarkShort: "Target 132°F",
  /** The label at the end of the carryover tail, one line each. */
  tail: (finalF: number) => ["Sear + rest", formatTemp(finalF)],
  intro: "Goal: medium-rare, 130–135°F after the sear.",
  needPull: "Pick a pull temperature first.",
  /** The Start button until a pull temperature is picked. */
  pickPull: "Pick a temperature above",
  sear: "After the pull: tent it while the grill heats to 450–500°F, then sear 1–2 min a side.",
  chartDone: "The dotted tail after the pull is the sear and rest: carryover.",
  grillLabel: "Pellet grill with the lid open, a tri-tip on the grate, and Pip the thermometer on the hopper with his probes in the thickest part",
  idleLabel: "Pellet grill preheating with the lid open and an empty grate; Pip the thermometer waits on the hopper with his probes coiled",
  usda: "USDA: 145°F + 3-min rest for whole beef; medium-rare is below that.",
};

export const wingsText = {
  planLegend: "Heat plan",
  /** Which plan the method uses (docs/research/method.md). */
  pick: "Both plans reach the same temperature inside. Only a hot finish renders the skin.",
  doneMark: (f: number) => `Done ${formatTemp(f)}`,
  safeMark: (f: number) => `Safe ${formatTemp(f)}`,
  intro: "Low the whole way is picked. Cook it, then cook the other plan.",
  plans: { low: "Low the whole way", "low-then-hot": "Low, then hot" } satisfies Record<WingPlanId, string>,
  climbing: "Smoking low first. Raw meat takes smoke best.",
  heatingUp: "Climbing to 425°F. A pellet grill takes a few minutes to get there.",
  hot: "Grill's up to 425°F. That's what renders the skin.",
  chartIdle: "Dashed line: the plan. Both plans pull at 175°F.",
  chartRepeat: "Dotted line: your last cook. Both plans pull at 175°F.",
  grillLabel: "Pellet grill with the lid open, party wings on the grate, and Pip the thermometer on the hopper with his probes in the biggest pieces",
  idleLabel: "Pellet grill preheating with the lid open and an empty grate; Pip the thermometer waits on the hopper with his probes coiled",
};

/** What a guess became, shown first on the result card: what they guessed, what it was, and why. */
export interface GuessOutcome {
  guess: string;
  actual: string;
  cause: string;
  /** The same comparison as two labelled figures, for the result card. */
  figures: { guessLabel: string; guessed: string; actualLabel: string; actual: string };
}

/** The guess before a step's first cook. About the cook, never about the person: no right or wrong. */
export const guessText = {
  /** Pip, while the question is up. */
  pip: "One guess before it cooks.",
  announce: (question: string) => `One guess before it cooks. ${question}`,
  needGuess: "Pick a guess first.",
  cookIt: "Cook it",
  /** The Start button until a guess is picked: it says what is missing instead of looking ready. */
  pickFirst: "Pick a guess above",
  plan: "Your plan",
  change: "Change",
  changeWhat: " the plan",
  heading: "Your guess",
  /** On the chart; the short form is for narrow charts. */
  tag: "YOUR GUESS",
  tagShort: "GUESS",
};

const WRAP_WORD = { foil: "foil", paper: "paper", none: "no wrap" } satisfies Record<WrapKind, string>;

export const wingsGuess = {
  legend: "Which plan gives crisp skin?",
  options: {
    low: wingsText.plans.low,
    "low-then-hot": wingsText.plans["low-then-hot"],
    both: "Both the same",
  } satisfies Record<WingsGuessId, string>,
  summary: (plan: WingPlanId) => wingsText.plans[plan],
  outcome(
    guess: WingsGuessId,
    cooked: { plan: WingPlanId; insideF: number; crisp: boolean; hotPitF: number },
    /** Set once both plans have been cooked: the plans that came out crisp. */
    crispOfBoth: WingPlanId[] | null,
  ): GuessOutcome {
    const said = guess === "both" ? "both plans" : wingsText.plans[guess].toLowerCase();
    const guessed = guess === "both" ? "Both plans" : wingsText.plans[guess];
    const inside = formatTemp(cooked.insideF);
    if (crispOfBoth) {
      const crisp =
        crispOfBoth.length === 1
          ? `Only ${wingsText.plans[crispOfBoth[0]!].toLowerCase()} came out crisp.`
          : crispOfBoth.length
            ? "Both came out crisp."
            : "Neither came out crisp.";
      return {
        guess: `You guessed crisp skin from ${said}.`,
        actual: `Both plans reached ${inside} inside. ${crisp}`,
        cause: "Pit heat renders the skin. The internal temperature was the same.",
        figures: {
          guessLabel: "You guessed crisp skin from",
          guessed: guessed,
          actualLabel: "Crisp skin came from",
          actual: crispOfBoth.length === 1 ? wingsText.plans[crispOfBoth[0]!] : crispOfBoth.length ? "Both plans" : "Neither plan",
        },
      };
    }
    return {
      guess: `You guessed crisp skin from ${said}.`,
      actual: `${wingsText.plans[cooked.plan]}: ${inside} inside, ${cooked.crisp ? "crisp" : "soft"} skin.`,
      cause: cooked.crisp
        ? `The ${formatTemp(cooked.hotPitF)} pit rendered it. Cook the other plan to compare.`
        : "The pit never got hot enough to render it. Cook the other plan to compare.",
      figures: {
        guessLabel: "You guessed crisp skin from",
        guessed: guessed,
        actualLabel: wingsText.plans[cooked.plan],
        actual: cooked.crisp ? "Crisp skin" : "Rubbery skin",
      },
    };
  },
};

export const ribsGuess = {
  legend: (doneF: number) => `When will Pip read ${formatTemp(doneF)}?`,
  option: (minutes: number) => formatDuration(minutes),
  summary: (pitF: number, wrap: WrapKind) => `${ribsText.wraps[wrap]}, pit at ${formatTemp(pitF)}`,
  chart: (minutes: number) => `Your guess, flagged on the time axis: ${formatDuration(minutes)}.`,
  outcome(
    guess: { minutes: number; pitF: number; wrap: WrapKind },
    cook: {
      pitF: number;
      wrap: WrapKind;
      doneF: number;
      actualMinutes: number;
      deltaMinutes: number;
      close: boolean;
      stallMinutes: number;
      unwrappedStallMinutes: number;
    },
  ): GuessOutcome {
    const sameCook = guess.pitF === cook.pitF && guess.wrap === cook.wrap;
    const off = formatDuration(Math.abs(cook.deltaMinutes));
    const against = cook.close
      ? ", about when you guessed"
      : `, ${off} ${cook.deltaMinutes < 0 ? "sooner" : "later"} than that`;
    return {
      guess: sameCook
        ? `You guessed ${formatDuration(guess.minutes)}.`
        : `Your first guess was ${formatDuration(guess.minutes)}, for ${WRAP_WORD[guess.wrap]} at ${formatTemp(guess.pitF)}.`,
      actual: `${sameCook ? "Pip" : "This time Pip"} read ${formatTemp(cook.doneF)} at ${formatDuration(cook.actualMinutes)}${against}.`,
      cause:
        cook.wrap === "none"
          ? `With no wrap the ribs sweated through the whole stall: ${formatDuration(cook.stallMinutes)}.`
          : // The stall is counted up to the wrap, so foil and paper give the same figure: say what the wrap did to it.
            `Wrapped part-way through the stall, the ribs spent ${formatDuration(cook.stallMinutes)} in it, not ${formatDuration(cook.unwrappedStallMinutes)}.`,
      figures: {
        guessLabel: sameCook ? "You guessed" : `First guess (${WRAP_WORD[guess.wrap]}, ${formatTemp(guess.pitF)})`,
        guessed: formatDuration(guess.minutes),
        actualLabel: sameCook ? "It took" : "This cook took",
        actual: formatDuration(cook.actualMinutes),
      },
    };
  },
};

export const triTipGuess = {
  legend: "After the sear and rest, it ends",
  /** The legend as a spoken question. */
  question: "After the sear and rest, where does it end?",
  option: (id: TriTipGuessId, riseF: number) => (id === "same" ? "The same" : `${riseF}°F higher`),
  summary: (pullF: number) => `Pull at ${formatTemp(pullF)}`,
  mark: (endF: number) => `Your guess ${formatTemp(endF)}`,
  markShort: (endF: number) => `Guess ${formatTemp(endF)}`,
  chart: (endF: number) => `Your guess, ticked on the chart: it ends at ${formatTemp(endF)}.`,
  outcome(guess: { id: TriTipGuessId; riseF: number }, cook: { pullF: number; finalF: number }): GuessOutcome {
    const rise = Math.round(cook.finalF - cook.pullF);
    return {
      guess:
        guess.id === "same"
          ? `You guessed it would stay near ${formatTemp(cook.pullF)}.`
          : `You guessed ${guess.riseF}°F higher: ${formatTemp(cook.pullF + guess.riseF)}.`,
      actual: `It ended at ${formatTemp(cook.finalF)}, ${rise}°F above the pull.`,
      cause: "The sear and the rest keep cooking it off the grill. That is carryover.",
      figures: {
        guessLabel: "You guessed it ends at",
        guessed: formatTemp(cook.pullF + guess.riseF),
        actualLabel: "It ended at",
        actual: formatTemp(cook.finalF),
      },
    };
  },
};
