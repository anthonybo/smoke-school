export type CutId = "wings" | "ribs" | "tri-tip";

export const WRAP_KINDS = ["foil", "paper", "none"] as const;
export type WrapKind = (typeof WRAP_KINDS)[number];

export interface CutProfile {
  id: CutId;
  name: string;
  /** Fridge-cold start, °F. */
  startTempF: number;
  /** Minutes for the core to close ~63% of the gap to pit temperature (Newton's law of heating). */
  tauMinutes: number;
  /** Evaporative stall: heating slows by `strength` (0–1) while the core is in this band. */
  stall?: { fromF: number; toF: number; strength: number };
  /** Rise after the pull from a low-heat cook, and gain from a hard sear plus its rest. */
  carryoverF: { lowHeat: number; sear: number; afterSearRest: number };
  /** USDA safe minimum and the texture window this lesson aims for (final, after carryover). */
  targets: { safeF: number; idealF: [number, number] };
}

export interface PitPhase {
  /** Minute the controller is set to this temperature. */
  atMinute: number;
  pitTempF: number;
}

export interface CookPlan {
  /** Controller set points; the first must start at minute 0. */
  phases: PitPhase[];
  /** Ribs: wrap when the core reaches `atF`; unwrap after `minutes` or at `untilF`, whichever is first. */
  wrap?: { kind: Exclude<WrapKind, "none">; atF: number; minutes: number; untilF: number };
  /** Take the meat off at this internal temperature. */
  pullAtF: number;
  /** Tri-tip reverse sear after the pull. */
  sear?: boolean;
}

export interface Sample {
  minute: number;
  pitF: number;
  coreF: number;
}

export type CookEventKind = "pit-change" | "stall-start" | "stall-end" | "wrap" | "unwrap" | "pull";

export interface CookEvent {
  minute: number;
  kind: CookEventKind;
  coreF: number;
}

export interface CookResult {
  samples: Sample[];
  events: CookEvent[];
  pulledAtF: number;
  /** After carryover (and the sear, if any). */
  finalCoreF: number;
  totalMinutes: number;
  /** Minutes the pit spent at or above 375°F (wing skin needs this to render). */
  hotMinutes: number;
  /** Minutes the core spent in the stall band unwrapped. */
  stallMinutes: number;
  timedOut: boolean;
}
