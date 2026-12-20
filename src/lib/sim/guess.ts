import { isCrisp } from "./evaluate";
import { simulateCook } from "./model";
import { WING_PLAN_IDS, type WingPlanId, ribsPlan, triTipPlan, wingsPlan } from "./plans";
import { WRAP_KINDS, type CookResult, type CutProfile, type WrapKind } from "./types";

// The guess a learner makes before each first cook: the options, and how the cook compares with the one
// they picked. Every number is read from the simulator for the learner's own choice; none is written in.

// Each option carries `correct`: the one the simulator supports. The screens never grade a guess, so
// nothing on screen reads it; it is the builders' contract, and the tests hold it against the model.

/** Time options are offered to the nearest five minutes ("about 3 h 35 min"). */
export const GUESS_STEP_MINUTES = 5;

export interface RibsGuessOption {
  /** The wrap whose finish time this is, at the learner's pit temperature. */
  value: WrapKind;
  minutes: number;
  correct: boolean;
}

/**
 * "When will the probe read the done temperature?" The finish time for the learner's pit and wrap, and
 * the finish times of the other two wraps at the same pit, shortest first.
 */
export function ribsGuessOptions(cut: CutProfile, pitF: number, wrap: WrapKind): RibsGuessOption[] {
  return WRAP_KINDS.map((w) => ({
    value: w,
    minutes: roundTo(simulateCook(cut, ribsPlan(pitF, w)).totalMinutes, GUESS_STEP_MINUTES),
    correct: w === wrap,
  })).sort((a, b) => a.minutes - b.minutes);
}

export interface RibsGuessResult {
  actualMinutes: number;
  /** Cook time minus the guess: negative when the ribs finished sooner than guessed. */
  deltaMinutes: number;
  /** The cook landed on the guess (within the rounding of the options). */
  close: boolean;
  stallMinutes: number;
  /** How long the stall lasts at this pit temperature with no wrap. */
  unwrappedStallMinutes: number;
}

export function ribsGuessResult(
  cut: CutProfile,
  pitF: number,
  guessMinutes: number,
  result: CookResult,
): RibsGuessResult {
  const deltaMinutes = Math.round(result.totalMinutes - guessMinutes);
  return {
    actualMinutes: result.totalMinutes,
    deltaMinutes,
    close: Math.abs(deltaMinutes) <= GUESS_STEP_MINUTES / 2,
    stallMinutes: result.stallMinutes,
    unwrappedStallMinutes: simulateCook(cut, ribsPlan(pitF, "none")).stallMinutes,
  };
}

export type TriTipGuessId = "same" | "half" | "full";

export interface TriTipGuessOption {
  value: TriTipGuessId;
  /** Rise after the pull, °F. */
  riseF: number;
  /** Where that would leave the meat after the sear and rest, °F. */
  endF: number;
  correct: boolean;
}

/**
 * "Where does it end after the sear and rest?" No rise, half the simulated carryover, or all of it.
 * Only the last matches what the simulator does for this pull.
 */
export function triTipGuessOptions(cut: CutProfile, pullF: number): TriTipGuessOption[] {
  const result = simulateCook(cut, triTipPlan(pullF));
  const rise = Math.round(result.finalCoreF - result.pulledAtF);
  const ids: readonly TriTipGuessId[] = ["same", "half", "full"];
  return [0, Math.round(rise / 2), rise].map((riseF, i) => ({
    value: ids[i]!,
    riseF,
    endF: Math.round(result.pulledAtF) + riseF,
    correct: riseF === rise,
  }));
}

export type WingsGuessId = WingPlanId | "both";

/** The plans the simulator gives crisp skin (the same rule the verdict and the drawing use). */
export function wingsCrispPlans(cut: CutProfile): WingPlanId[] {
  return WING_PLAN_IDS.filter((id) => isCrisp(simulateCook(cut, wingsPlan(id)).hotMinutes));
}

/** "Which plan gives crisp skin?" One plan, the other, or both. */
export function wingsGuessOptions(cut: CutProfile): { value: WingsGuessId; correct: boolean }[] {
  const crisp = wingsCrispPlans(cut);
  const answer: WingsGuessId | null = crisp.length === WING_PLAN_IDS.length ? "both" : (crisp[0] ?? null);
  return ([...WING_PLAN_IDS, "both"] as const).map((value) => ({ value, correct: value === answer }));
}

function roundTo(n: number, step: number): number {
  return Math.round(n / step) * step;
}
