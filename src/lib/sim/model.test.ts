import { CUTS } from "./cuts";
import { simulateCook } from "./model";
import { ribsPlan, triTipPlan, wingsPlan } from "./plans";

describe("simulateCook", () => {
  it("never lets the core pass the pit temperature", () => {
    const r = simulateCook(CUTS.ribs, { phases: [{ atMinute: 0, pitTempF: 190 }], pullAtF: 200 });
    expect(r.timedOut).toBe(true);
    for (const s of r.samples) expect(s.coreF).toBeLessThanOrEqual(190);
  });

  it("heats monotonically from the fridge-cold start", () => {
    const r = simulateCook(CUTS["tri-tip"], triTipPlan(112));
    expect(r.samples[0]?.coreF).toBe(38);
    for (let i = 1; i < r.samples.length; i++) {
      expect(r.samples[i]!.coreF).toBeGreaterThanOrEqual(r.samples[i - 1]!.coreF);
    }
  });

  it("wings: low-then-hot crisps the skin, low-only does not", () => {
    const hot = simulateCook(CUTS.wings, wingsPlan("low-then-hot"));
    const low = simulateCook(CUTS.wings, wingsPlan("low"));
    expect(hot.hotMinutes).toBeGreaterThanOrEqual(8);
    expect(low.hotMinutes).toBe(0);
    // Sourced: 250°F then 425°F is "just over an hour"; 250°F low-only reaches 175°F in 1–1.5 h [party-wings.md §7].
    expect(hot.totalMinutes).toBeGreaterThanOrEqual(52);
    expect(hot.totalMinutes).toBeLessThanOrEqual(75);
    expect(low.totalMinutes).toBeGreaterThanOrEqual(60);
    expect(low.totalMinutes).toBeLessThanOrEqual(100);
  });

  it("ribs: unwrapped ribs stall between 150 and 170°F", () => {
    const r = simulateCook(CUTS.ribs, ribsPlan(250, "none"));
    const start = r.events.find((e) => e.kind === "stall-start");
    const end = r.events.find((e) => e.kind === "stall-end");
    expect(start?.coreF).toBeGreaterThanOrEqual(145);
    expect(end?.coreF).toBeLessThanOrEqual(175);
    // Mild, per ribs.md §9: "slow creep, not flat for hours".
    expect(r.stallMinutes).toBeGreaterThanOrEqual(45);
    expect(r.stallMinutes).toBeLessThanOrEqual(80);
  });

  it("ribs: a foil wrap shortens the stall and the cook", () => {
    const none = simulateCook(CUTS.ribs, ribsPlan(250, "none"));
    const foil = simulateCook(CUTS.ribs, ribsPlan(250, "foil"));
    const paper = simulateCook(CUTS.ribs, ribsPlan(250, "paper"));
    expect(foil.stallMinutes).toBeLessThan(none.stallMinutes);
    expect(foil.totalMinutes).toBeLessThan(paper.totalMinutes);
    expect(paper.totalMinutes).toBeLessThan(none.totalMinutes);
    // Sourced: baby backs 4–5 h at 225°F, ~15–25% shorter at 250°F; no wrap adds time [ribs.md §9].
    expect(foil.totalMinutes / 60).toBeGreaterThanOrEqual(3.4);
    expect(foil.totalMinutes / 60).toBeLessThanOrEqual(4.25);
    // No wrap adds about 30–60+ min over a wrapped cook [ribs.md §9].
    expect(none.totalMinutes - foil.totalMinutes).toBeGreaterThanOrEqual(30);
    expect(none.totalMinutes - foil.totalMinutes).toBeLessThanOrEqual(60);
    const at225 = simulateCook(CUTS.ribs, ribsPlan(225, "foil")).totalMinutes / 60;
    expect(at225).toBeGreaterThanOrEqual(4);
    expect(at225).toBeLessThanOrEqual(5);
  });

  it("ribs: the wrap stays on 40–60 min and comes off by 195°F so the bark firms before done", () => {
    const r = simulateCook(CUTS.ribs, ribsPlan(250, "foil"));
    const wrap = r.events.find((e) => e.kind === "wrap");
    const unwrap = r.events.find((e) => e.kind === "unwrap");
    expect(unwrap).toBeDefined();
    expect(unwrap!.coreF).toBeLessThanOrEqual(196);
    expect(unwrap!.minute - wrap!.minute).toBeGreaterThanOrEqual(40);
    expect(unwrap!.minute - wrap!.minute).toBeLessThanOrEqual(60);
    expect(r.totalMinutes - unwrap!.minute).toBeGreaterThanOrEqual(10);
  });

  it("pulls at the target exactly, so 'pull at 175°F' reads 175°F", () => {
    for (const id of ["low", "low-then-hot"] as const) {
      expect(simulateCook(CUTS.wings, wingsPlan(id)).pulledAtF).toBe(175);
    }
    expect(simulateCook(CUTS["tri-tip"], triTipPlan(112)).pulledAtF).toBe(112);
  });

  it("ribs: a hotter pit finishes sooner", () => {
    const t = (pit: number) => simulateCook(CUTS.ribs, ribsPlan(pit, "foil")).totalMinutes;
    expect(t(275)).toBeLessThan(t(250));
    expect(t(250)).toBeLessThan(t(225));
  });

  it("tri-tip: a 110–115°F pull lands medium-rare (130–135°F) after sear and rest", () => {
    const r = simulateCook(CUTS["tri-tip"], triTipPlan(112));
    expect(r.finalCoreF).toBeGreaterThanOrEqual(130);
    expect(r.finalCoreF).toBeLessThanOrEqual(135);
    // Sourced: about 45–90 min at 225°F for ~2 lb.
    expect(r.totalMinutes).toBeGreaterThanOrEqual(45);
    expect(r.totalMinutes).toBeLessThanOrEqual(90);
  });

  it("carryover: tri-tip gains 10–20°F from the sear and rest; ribs only a couple", () => {
    const tri = simulateCook(CUTS["tri-tip"], triTipPlan(112));
    const ribs = simulateCook(CUTS.ribs, ribsPlan(250, "foil"));
    expect(tri.finalCoreF - tri.pulledAtF).toBeGreaterThanOrEqual(10);
    expect(tri.finalCoreF - tri.pulledAtF).toBeLessThanOrEqual(20);
    expect(ribs.finalCoreF - ribs.pulledAtF).toBeLessThanOrEqual(5);
  });
});
