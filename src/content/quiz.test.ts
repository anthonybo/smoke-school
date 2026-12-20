import { CUTS } from "@/lib/sim/cuts";
import { isCrisp } from "@/lib/sim/evaluate";
import { simulateCook } from "@/lib/sim/model";
import { WINGS_LOW_F, WINGS_PULL_F, wingsPlan } from "@/lib/sim/plans";
import { QUESTIONS } from "./quiz";

describe("final-step questions", () => {
  it("each has three distinct options and an answer that is one of them", () => {
    for (const q of QUESTIONS) {
      expect(q.options).toHaveLength(3);
      expect(new Set(q.options.map((o) => o.id)).size).toBe(3);
      expect(new Set(q.options.map((o) => o.label)).size).toBe(3);
      expect(q.options.some((o) => o.id === q.answer)).toBe(true);
    }
  });

  // The wings question once named an answer the simulator's own crisp-skin rule rejected. Hold each
  // option against the model: only the hot finish renders the skin.
  it("wings: only the hot finish gives crisp skin in the simulator", () => {
    const cook = (pullAtF: number, plan: "low" | "low-then-hot") =>
      simulateCook(CUTS.wings, { ...wingsPlan(plan), pullAtF });
    expect(isCrisp(cook(WINGS_PULL_F, "low-then-hot").hotMinutes)).toBe(true);
    // "Pull later" at the same low heat: hotter inside, skin unchanged.
    const later = cook(WINGS_PULL_F + 15, "low");
    expect(later.timedOut ?? false).toBe(false);
    expect(later.pulledAtF).toBeGreaterThan(WINGS_PULL_F);
    expect(WINGS_PULL_F + 15).toBeLessThan(WINGS_LOW_F);
    expect(isCrisp(later.hotMinutes)).toBe(false);
    expect(isCrisp(cook(WINGS_PULL_F, "low").hotMinutes)).toBe(false);
  });
});
