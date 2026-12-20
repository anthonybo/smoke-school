import type { Notes } from "@/lib/progress/types";
import { CUTS } from "./cuts";
import { simulateCook } from "./model";
import {
  RIBS_PIT_OPTIONS,
  TRI_TIP_METHOD_PULL_F,
  TRI_TIP_PULL_OPTIONS,
  ribsPlan,
  triTipPlan,
  wingsPlan,
  type WingPlanId,
} from "./plans";
import type { CookPlan, CookResult, CutId, WrapKind } from "./types";

// What the final step looks back on: how far apart rib cooks finish, and the learner's three cooks
// re-simulated from their saved choices (the model is deterministic, so the curves are the ones they saw).

export const RIBS_WRAPS: readonly WrapKind[] = ["foil", "paper", "none"];
/** The plan the ribs lesson teaches, drawn when the learner skipped that cook (method.md). */
export const RIBS_LESSON = { pitF: 250, wrap: "foil" } as const satisfies { pitF: number; wrap: WrapKind };

export interface RibsFinish {
  pitF: number;
  wrap: WrapKind;
  minutes: number;
}

export interface RibsSpread {
  fastest: RibsFinish;
  slowest: RibsFinish;
  /** Slowest minus fastest, in minutes. */
  spreadMinutes: number;
}

export function ribsFinish(pitF: number, wrap: WrapKind): RibsFinish {
  return { pitF, wrap, minutes: simulateCook(CUTS.ribs, ribsPlan(pitF, wrap)).totalMinutes };
}

/** Fastest and slowest finish across every pit temperature and wrap the ribs step offers. */
export function ribsSpread(): RibsSpread {
  const all = RIBS_PIT_OPTIONS.flatMap((pitF) => RIBS_WRAPS.map((wrap) => ribsFinish(pitF, wrap)));
  const sorted = [...all].sort((a, b) => a.minutes - b.minutes);
  const fastest = sorted[0]!;
  const slowest = sorted.at(-1)!;
  return { fastest, slowest, spreadMinutes: slowest.minutes - fastest.minutes };
}

/** Which of the three opening answers the spread supports. */
export function spreadAnswer(spreadMinutes: number): NonNullable<Notes["opening"]> {
  if (spreadMinutes >= 60) return "hour-plus";
  return spreadMinutes >= 20 ? "half-hour" : "minutes";
}

interface ReviewBase {
  cut: CutId;
  /** True when this is the learner's own cook; false when it is the lesson's plan, drawn because they skipped it. */
  own: boolean;
  plan: CookPlan;
  result: CookResult;
}

export type ReviewCook =
  | (ReviewBase & { cut: "wings"; wingPlan: WingPlanId })
  | (ReviewBase & { cut: "ribs"; pitF: number; wrap: WrapKind })
  | (ReviewBase & { cut: "tri-tip"; pullF: number });

function isOption<T extends number>(options: readonly T[], value: number | undefined): value is T {
  return value !== undefined && (options as readonly number[]).includes(value);
}

/** The learner's ribs cook, when the saved pit temperature is one the step offers. */
export function ownRibs(notes: Notes): { pitF: number; wrap: WrapKind } | null {
  return notes.ribs && isOption(RIBS_PIT_OPTIONS, notes.ribs.pitF) ? notes.ribs : null;
}

/**
 * Wings, ribs, tri-tip in lesson order: the learner's last cook of each where one is saved, otherwise the
 * lesson's own plan (marked `own: false`). Saved values the steps never offer count as skipped.
 */
export function reviewCooks(notes: Notes): [ReviewCook, ReviewCook, ReviewCook] {
  const wingPlan = notes.wings?.at(-1);
  const ribs = ownRibs(notes);
  const pull = isOption(TRI_TIP_PULL_OPTIONS, notes.triTip) ? notes.triTip : undefined;

  const wings = wingsPlan(wingPlan ?? "low-then-hot");
  const rack = ribsPlan((ribs ?? RIBS_LESSON).pitF, (ribs ?? RIBS_LESSON).wrap);
  const tip = triTipPlan(pull ?? TRI_TIP_METHOD_PULL_F);

  return [
    { cut: "wings", own: wingPlan !== undefined, wingPlan: wingPlan ?? "low-then-hot", plan: wings, result: simulateCook(CUTS.wings, wings) },
    { cut: "ribs", own: ribs !== null, ...(ribs ?? RIBS_LESSON), plan: rack, result: simulateCook(CUTS.ribs, rack) },
    { cut: "tri-tip", own: pull !== undefined, pullF: pull ?? TRI_TIP_METHOD_PULL_F, plan: tip, result: simulateCook(CUTS["tri-tip"], tip) },
  ];
}

/** What a reverse-seared tri-tip gains after the pull: the rest, the sear and the rest after it. */
export function triTipCarryoverF(): number {
  const c = CUTS["tri-tip"].carryoverF;
  return c.lowHeat + c.sear + c.afterSearRest;
}

/** The probe reading if a tri-tip that has reached `fromF` is left on the grill for `minutes` more. */
export function triTipAfterWait(fromF: number, minutes: number): number {
  const reached = simulateCook(CUTS["tri-tip"], triTipPlan(fromF)).totalMinutes;
  // A pull temperature the low pit can't reach, so the cook runs on past the wait.
  const long = simulateCook(CUTS["tri-tip"], triTipPlan(CUTS["tri-tip"].targets.safeF + 40));
  const later = long.samples.find((s) => s.minute >= reached + minutes) ?? long.samples.at(-1)!;
  return Math.round(later.coreF);
}
