import type { CookEvent, CookPlan, CookResult, CutProfile, Sample } from "./types";

/** Integration step, minutes. */
const DT = 0.5;
/** A cook that hasn't reached its pull temperature by now is stopped (pit set too low). */
export const MAX_MINUTES = 12 * 60;
/** How fast a pellet grill's pit climbs or falls after a new set point, °F per minute (~10 min 225→450). */
const PIT_RISE_PER_MIN = 22;
const PIT_FALL_PER_MIN = 10;
/** Pit temperature at or above this renders wing skin. */
export const HOT_PIT_F = 375;

const WRAP_EFFECT = {
  // Foil seals tight: no evaporation, braises faster.
  foil: { tauScale: 0.7, stallScale: 0 },
  // Butcher paper breathes a little: most of the stall goes, a bit slower than foil.
  paper: { tauScale: 0.85, stallScale: 0.3 },
} as const;

function setPointAt(plan: CookPlan, minute: number): number {
  let set = plan.phases[0]?.pitTempF ?? 225;
  for (const phase of plan.phases) {
    if (phase.atMinute <= minute) set = phase.pitTempF;
  }
  return set;
}

/** 0–1: how deep into the stall band the core is (soft edges so the curve bends, not kinks). */
function stallDepth(coreF: number, band: { fromF: number; toF: number }): number {
  const edge = 4;
  if (coreF < band.fromF - edge || coreF > band.toF + edge) return 0;
  const inFrom = Math.min(1, (coreF - (band.fromF - edge)) / (2 * edge));
  const inTo = Math.min(1, (band.toF + edge - coreF) / (2 * edge));
  return Math.max(0, Math.min(inFrom, inTo));
}

/**
 * Simulate a cook. Core temperature follows Newton's law of heating toward the pit temperature
 * (dT/dt = (pit − core) / τ), slowed inside the stall band unless wrapped. Computes the whole cook at
 * once; the UI only plays the samples back.
 */
export function simulateCook(cut: CutProfile, plan: CookPlan): CookResult {
  const samples: Sample[] = [];
  const events: CookEvent[] = [];
  let core = cut.startTempF;
  let pit = setPointAt(plan, 0);
  let minute = 0;
  let wrappedAt: number | null = null;
  let unwrapped = false;
  let inStall = false;
  let hotMinutes = 0;
  let stallMinutes = 0;
  let lastSet = pit;

  samples.push({ minute: 0, pitF: round(pit), coreF: round(core) });

  while (core < plan.pullAtF && minute < MAX_MINUTES) {
    const set = setPointAt(plan, minute);
    if (set !== lastSet) {
      events.push({ minute, kind: "pit-change", coreF: round(core) });
      lastSet = set;
    }
    pit =
      pit < set
        ? Math.min(set, pit + PIT_RISE_PER_MIN * DT)
        : Math.max(set, pit - PIT_FALL_PER_MIN * DT);

    if (plan.wrap && wrappedAt === null && core >= plan.wrap.atF) {
      wrappedAt = minute;
      events.push({ minute, kind: "wrap", coreF: round(core) });
    }
    const wrapped = wrappedAt !== null && !unwrapped;
    if (wrapped && plan.wrap && (minute - (wrappedAt ?? 0) >= plan.wrap.minutes || core >= plan.wrap.untilF)) {
      unwrapped = true;
      events.push({ minute, kind: "unwrap", coreF: round(core) });
    }

    const effect = wrapped && plan.wrap ? WRAP_EFFECT[plan.wrap.kind] : { tauScale: 1, stallScale: 1 };
    const depth = cut.stall ? stallDepth(core, cut.stall) * cut.stall.strength * effect.stallScale : 0;

    if (depth > 0.3 && !inStall) {
      inStall = true;
      events.push({ minute, kind: "stall-start", coreF: round(core) });
    } else if (depth <= 0.3 && inStall) {
      inStall = false;
      events.push({ minute, kind: "stall-end", coreF: round(core) });
    }
    if (inStall) stallMinutes += DT;
    if (pit >= HOT_PIT_F) hotMinutes += DT;

    const rate = ((pit - core) / (cut.tauMinutes * effect.tauScale)) * (1 - depth);
    if (rate > 0 && core + rate * DT >= plan.pullAtF) {
      // Pull the moment the probe reads the target, not up to a step later (so "pull at 175°F" reads 175).
      minute += (plan.pullAtF - core) / rate;
      core = plan.pullAtF;
    } else {
      core += rate * DT;
      minute += DT;
    }

    if (Number.isInteger(minute)) samples.push({ minute, pitF: round(pit), coreF: round(core) });
  }

  minute = round(minute);
  if (inStall) events.push({ minute, kind: "stall-end", coreF: round(core) });
  const timedOut = core < plan.pullAtF;
  events.push({ minute, kind: "pull", coreF: round(core) });
  if (!Number.isInteger(minute)) samples.push({ minute, pitF: round(pit), coreF: round(core) });

  const c = cut.carryoverF;
  const finalCoreF = plan.sear ? core + c.lowHeat + c.sear + c.afterSearRest : core + c.lowHeat;

  return {
    samples,
    events,
    pulledAtF: round(core),
    finalCoreF: round(finalCoreF),
    totalMinutes: minute,
    hotMinutes,
    stallMinutes,
    timedOut,
  };
}

function round(n: number): number {
  return Math.round(n * 10) / 10;
}

/** Minutes of 375°F+ pit heat up to sample `index` (samples are one minute apart). */
export function hotMinutesUpTo(result: CookResult, index: number): number {
  return result.samples.slice(0, index + 1).filter((s) => s.pitF >= HOT_PIT_F).length;
}
