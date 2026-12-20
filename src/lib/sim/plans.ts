import type { CookPlan, WrapKind } from "./types";

// The method each step teaches (docs/research/method.md), as simulator plans.

export const WING_PLAN_IDS = ["low", "low-then-hot"] as const;
export type WingPlanId = (typeof WING_PLAN_IDS)[number];

/** A learner's choices on the three cook steps: enough to simulate each cook again. */
export interface CookChoices {
  /** Wing heat plans cooked so far, the most recent last. */
  wings?: WingPlanId[];
  /** The last ribs cook. */
  ribs?: { pitF: number; wrap: WrapKind };
  /** The last tri-tip pull temperature, °F. */
  triTip?: number;
}

export const WINGS_LOW_F = 250;
export const WINGS_HOT_F = 425;
export const WINGS_SWITCH_MINUTE = 30;
export const WINGS_PULL_F = 175;
/** The plan the method uses (method.md): smoke low, finish hot. */
export const WINGS_METHOD_PLAN: WingPlanId = "low-then-hot";

export function wingsPlan(id: WingPlanId): CookPlan {
  const phases = [{ atMinute: 0, pitTempF: WINGS_LOW_F }];
  if (id === "low-then-hot") phases.push({ atMinute: WINGS_SWITCH_MINUTE, pitTempF: WINGS_HOT_F });
  return { phases, pullAtF: WINGS_PULL_F };
}

export const RIBS_PIT_OPTIONS = [225, 250, 275] as const;
/** Wrap at the stall (method.md: ~165°F) for about an hour, unwrapping by 195°F so the bark firms before ~200°F. */
export const RIBS_WRAP_AT_F = 165;
export const RIBS_WRAP_MINUTES = 60;
export const RIBS_UNWRAP_BY_F = 195;
export const RIBS_DONE_F = 200;
/** The wrap the method uses (method.md): foil. */
export const RIBS_METHOD_WRAP: WrapKind = "foil";

export function ribsPlan(pitTempF: number, wrap: WrapKind): CookPlan {
  return {
    phases: [{ atMinute: 0, pitTempF }],
    pullAtF: RIBS_DONE_F,
    wrap:
      wrap === "none"
        ? undefined
        : { kind: wrap, atF: RIBS_WRAP_AT_F, minutes: RIBS_WRAP_MINUTES, untilF: RIBS_UNWRAP_BY_F },
  };
}

export const TRI_TIP_PIT_F = 225;
export const TRI_TIP_PULL_OPTIONS = [100, 112, 125, 135] as const;
/** The method's pull (110–115°F), used to draw the plan line before a pull is chosen. */
export const TRI_TIP_METHOD_PULL_F = 112;
/** Grill set point for the reverse sear (method.md: 450–500°F). */
export const TRI_TIP_SEAR_PIT_F = 500;

export function triTipPlan(pullAtF: number): CookPlan {
  return { phases: [{ atMinute: 0, pitTempF: TRI_TIP_PIT_F }], pullAtF, sear: true };
}
