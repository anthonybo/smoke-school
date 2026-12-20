import { describe, expect, it } from "vitest";
import { CUTS } from "./cuts";
import {
  GUESS_STEP_MINUTES,
  ribsGuessOptions,
  ribsGuessResult,
  triTipGuessOptions,
  wingsCrispPlans,
  wingsGuessOptions,
} from "./guess";
import { simulateCook } from "./model";
import { RIBS_PIT_OPTIONS, TRI_TIP_PULL_OPTIONS, ribsPlan, triTipPlan } from "./plans";
import type { WrapKind } from "./types";

const WRAPS: WrapKind[] = ["foil", "paper", "none"];

describe("ribs guess options", () => {
  for (const pitF of RIBS_PIT_OPTIONS) {
    for (const wrap of WRAPS) {
      it(`${pitF}°F, ${wrap}: three distinct times, exactly one of them this cook's`, () => {
        const options = ribsGuessOptions(CUTS.ribs, pitF, wrap);
        const actual = simulateCook(CUTS.ribs, ribsPlan(pitF, wrap)).totalMinutes;
        expect(options).toHaveLength(3);
        expect(new Set(options.map((o) => o.minutes)).size).toBe(3);
        expect(new Set(options.map((o) => o.value)).size).toBe(3);
        const correct = options.filter((o) => o.correct);
        expect(correct).toHaveLength(1);
        expect(correct[0]!.value).toBe(wrap);
        // The correct option is the cook's own time, to the nearest step; the others are further off.
        expect(Math.abs(correct[0]!.minutes - actual)).toBeLessThanOrEqual(GUESS_STEP_MINUTES / 2);
        for (const o of options.filter((o) => !o.correct)) {
          expect(Math.abs(o.minutes - actual)).toBeGreaterThan(GUESS_STEP_MINUTES / 2);
        }
        // Only the correct option reads as "close" against the cook.
        const result = simulateCook(CUTS.ribs, ribsPlan(pitF, wrap));
        expect(options.filter((o) => ribsGuessResult(CUTS.ribs, pitF, o.minutes, result).close)).toEqual(correct);
      });
    }
  }

  it("is deterministic and ordered shortest first", () => {
    const a = ribsGuessOptions(CUTS.ribs, 250, "paper");
    expect(ribsGuessOptions(CUTS.ribs, 250, "paper")).toEqual(a);
    expect(a.map((o) => o.minutes)).toEqual([...a.map((o) => o.minutes)].sort((x, y) => x - y));
    expect(a.every((o) => o.minutes % GUESS_STEP_MINUTES === 0)).toBe(true);
  });

  it("compares a guess with the cook: the difference and both stall lengths", () => {
    const result = simulateCook(CUTS.ribs, ribsPlan(250, "foil"));
    const none = simulateCook(CUTS.ribs, ribsPlan(250, "none"));
    const late = ribsGuessResult(CUTS.ribs, 250, 250, result);
    expect(late.deltaMinutes).toBe(Math.round(result.totalMinutes - 250));
    expect(late.deltaMinutes).toBeLessThan(0);
    expect(late.close).toBe(false);
    expect(late.stallMinutes).toBe(result.stallMinutes);
    expect(late.unwrappedStallMinutes).toBe(none.stallMinutes);
    expect(late.unwrappedStallMinutes).toBeGreaterThan(late.stallMinutes);
  });
});

describe("tri-tip guess options", () => {
  for (const pullF of TRI_TIP_PULL_OPTIONS) {
    it(`pull at ${pullF}°F: three distinct ends, exactly one the simulated one`, () => {
      const options = triTipGuessOptions(CUTS["tri-tip"], pullF);
      const result = simulateCook(CUTS["tri-tip"], triTipPlan(pullF));
      expect(options.map((o) => o.value)).toEqual(["same", "half", "full"]);
      expect(new Set(options.map((o) => o.endF)).size).toBe(3);
      expect(options[0]!.endF).toBe(pullF);
      const correct = options.filter((o) => o.correct);
      expect(correct).toHaveLength(1);
      expect(correct[0]!.endF).toBe(Math.round(result.finalCoreF));
      // Each wrong option is far enough from the real end to tell apart on the thermometer.
      for (const o of options.filter((o) => !o.correct)) {
        expect(Math.abs(o.endF - result.finalCoreF)).toBeGreaterThanOrEqual(5);
      }
      expect(triTipGuessOptions(CUTS["tri-tip"], pullF)).toEqual(options);
    });
  }
});

describe("wings guess options", () => {
  it("offers both plans and 'both', with exactly one matching the simulator", () => {
    const options = wingsGuessOptions(CUTS.wings);
    expect(options.map((o) => o.value)).toEqual(["low", "low-then-hot", "both"]);
    expect(options.filter((o) => o.correct)).toHaveLength(1);
    expect(wingsGuessOptions(CUTS.wings)).toEqual(options);
  });

  it("marks the plan the simulator crisps: hot pit heat, not internal temperature", () => {
    expect(wingsCrispPlans(CUTS.wings)).toEqual(["low-then-hot"]);
    expect(wingsGuessOptions(CUTS.wings).find((o) => o.correct)!.value).toBe("low-then-hot");
  });
});
