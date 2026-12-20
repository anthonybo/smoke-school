import { WING_PLAN_IDS, type CookChoices, type WingPlanId } from "@/lib/sim/plans";
import { WRAP_KINDS, type WrapKind } from "@/lib/sim/types";
import type { StepId } from "@/lib/steps";

export const PROGRESS_VERSION = 2;

const OPENING_GUESSES = ["minutes", "half-hour", "hour-plus"] as const;
export type OpeningGuess = (typeof OPENING_GUESSES)[number];

/**
 * What the learner said and did, kept so later steps can come back to it: the opening guess is
 * answered at the end with their own cooks, and the final step redraws those cooks side by side.
 * Choices only; the cooks themselves are re-simulated (the model is deterministic).
 */
export interface Notes extends CookChoices {
  /** Basics: "the recipe says 5 hours; how far off can that be?" */
  opening?: OpeningGuess;
}

export interface Progress {
  /** A stored progress with any other version is discarded, never half-loaded. */
  version: typeof PROGRESS_VERSION;
  lastStep: StepId;
  completed: StepId[];
  notes: Notes;
  updatedAt: string;
}

/** Keeps only well-formed notes, so a hand-edited or damaged store can't break a later step. */
export function cleanNotes(value: unknown): Notes {
  if (!value || typeof value !== "object") return {};
  const v = value as Record<string, unknown>;
  const notes: Notes = {};
  if ((OPENING_GUESSES as readonly unknown[]).includes(v.opening)) notes.opening = v.opening as OpeningGuess;
  if (Array.isArray(v.wings)) {
    const plans = v.wings.filter((p): p is WingPlanId => (WING_PLAN_IDS as readonly unknown[]).includes(p));
    if (plans.length) notes.wings = [...new Set(plans)];
  }
  const ribs = v.ribs as Record<string, unknown> | null | undefined;
  if (ribs && typeof ribs === "object" && typeof ribs.pitF === "number" && (WRAP_KINDS as readonly unknown[]).includes(ribs.wrap)) {
    notes.ribs = { pitF: ribs.pitF, wrap: ribs.wrap as WrapKind };
  }
  if (typeof v.triTip === "number" && Number.isFinite(v.triTip)) notes.triTip = v.triTip;
  return notes;
}
