import type { StepId } from "@/content/steps";

export const PROGRESS_VERSION = 2;

export const OPENING_GUESSES = ["minutes", "half-hour", "hour-plus"] as const;
export type OpeningGuess = (typeof OPENING_GUESSES)[number];

/**
 * What the learner said and did, kept so later steps can come back to it: the opening guess is
 * answered at the end with their own cooks, and the final step redraws those cooks side by side.
 * Choices only; the cooks themselves are re-simulated (the model is deterministic).
 */
export interface Notes {
  /** Basics: "how far apart can two cooks of the same rib recipe finish?" */
  opening?: OpeningGuess;
  /** Wing heat plans cooked so far. */
  wings?: ("low" | "low-then-hot")[];
  /** The last ribs cook. */
  ribs?: { pitF: number; wrap: "foil" | "paper" | "none" };
  /** The last tri-tip pull temperature, °F. */
  triTip?: number;
}

export interface Progress {
  /** A stored progress with any other version is discarded, never half-loaded. */
  version: typeof PROGRESS_VERSION;
  lastStep: StepId;
  completed: StepId[];
  notes: Notes;
  updatedAt: string;
}

const WING_PLANS = ["low", "low-then-hot"];
const WRAPS = ["foil", "paper", "none"];

/** Keeps only well-formed notes, so a hand-edited or damaged store can't break a later step. */
export function cleanNotes(value: unknown): Notes {
  if (!value || typeof value !== "object") return {};
  const v = value as Record<string, unknown>;
  const notes: Notes = {};
  if ((OPENING_GUESSES as readonly unknown[]).includes(v.opening)) notes.opening = v.opening as OpeningGuess;
  if (Array.isArray(v.wings)) {
    const plans = v.wings.filter((p): p is "low" | "low-then-hot" => WING_PLANS.includes(p as string));
    if (plans.length) notes.wings = [...new Set(plans)];
  }
  const ribs = v.ribs as Record<string, unknown> | null | undefined;
  if (ribs && typeof ribs === "object" && typeof ribs.pitF === "number" && WRAPS.includes(ribs.wrap as string)) {
    notes.ribs = { pitF: ribs.pitF, wrap: ribs.wrap as "foil" | "paper" | "none" };
  }
  if (typeof v.triTip === "number" && Number.isFinite(v.triTip)) notes.triTip = v.triTip;
  return notes;
}
