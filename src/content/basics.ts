import type { OpeningGuess } from "@/lib/progress/types";

export type TermId = "pit" | "internal" | "stall" | "carryover";
export type TermGroupId = "temperatures" | "surprises";

export interface Term {
  id: TermId;
  group: TermGroupId;
  /** The word on its tab. Always part of `term`, so the tab's visible label is in its name (WCAG 2.5.3). */
  tab: string;
  /** The full term: the panel's heading and the tab's accessible name. */
  term: string;
  body: string;
}

/** What the drawn grill shows. The pit sits inside the low-and-slow range, Pip's reading inside the stall. */
export const BASICS_GRILL = { pitF: 250, pipF: 160 };
/** Low-and-slow pit range, °F (docs/research/method.md: sources run 225–275°F). */
export const LOW_AND_SLOW_F = [225, 275] as const;

/**
 * The opening guess; the last step repeats it and answers it. Asked before any vocabulary, so it uses
 * none: no "pit", no "wrap", no cut the learner hasn't met. The last step answers with rib cooks and
 * says there what was changed between them (grill temperature and wrap).
 */
export const openingQuestion = "The recipe says: smoke for 5 hours. How far off can that be?";
/** The recipe time the question names, in minutes. The last step measures each cook against it. */
export const RECIPE_MINUTES = 5 * 60;

export const basicsText = {
  guessHeading: "First, a guess",
  guessLegend: openingQuestion,
  /**
   * Pip before the guess, and after it. Neither says what the answer is: the last step does. All of
   * Pip's lines on this step are short enough for one line on a phone, so the page never shifts under
   * the learner when one replaces another.
   */
  pipBeforeGuess: "Just a guess for now.",
  pipAfterGuess: "Noted. Back to it later.",
  wordsHeading: "Then four words",
  read: (n: number, total: number) => `${n} of ${total} read.`,
  readMark: "read",
  /** Pip, when all four words are read and the guess is not made. */
  guessLeft: "The guess is still open.",
  /** Pip, and the announcement, when the step is finished. */
  allDone: "Basics done. Now we cook.",
  grillLabel: "Pellet grill with the lid open, ribs on the grate, the pit temperature on the controller, and Pip the probe in the ribs showing their internal temperature",
};

export const OPENING_OPTIONS: { value: OpeningGuess; label: string }[] = [
  { value: "minutes", label: "A few minutes" },
  { value: "half-hour", label: "Half an hour" },
  { value: "hour-plus", label: "An hour or more" },
];

export const TERM_GROUPS: { id: TermGroupId; label: string }[] = [
  { id: "temperatures", label: "Two temperatures" },
  { id: "surprises", label: "Two surprises" },
];

export const TERMS: Term[] = [
  {
    id: "pit",
    group: "temperatures",
    tab: "Pit",
    term: "Pit temperature",
    body: `The air inside the grill. You set it on the controller: ${LOW_AND_SLOW_F[0]}–${LOW_AND_SLOW_F[1]}°F is low and slow.`,
  },
  {
    id: "internal",
    group: "temperatures",
    tab: "Internal",
    term: "Internal temperature",
    body: "The middle of the meat, read by a probe in the thickest part. This number says when it's done.",
  },
  {
    id: "stall",
    group: "surprises",
    tab: "Stall",
    term: "The stall",
    body: "Around 150–170°F ribs can sit flat for an hour or more: the surface sweats and cools itself. A wrap pushes through.",
  },
  {
    id: "carryover",
    group: "surprises",
    tab: "Carryover",
    term: "Carryover",
    body: "Meat keeps heating after you pull it. A hot sear and rest add 10–20°F to a big cut, so pull it early. Wings barely rise: pull them at the target.",
  },
];

/** Words drawn inside the small term figures (decorative: each repeats what the text beside it says). */
export const figureText = {
  lowAndSlow: "LOW AND SLOW",
  done: "DONE",
  inside: "Inside the meat",
  stall: "STALL",
  pull: "Pull",
  carryover: "+ carryover",
};
