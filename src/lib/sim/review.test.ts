import { CUTS } from "./cuts";
import { simulateCook } from "./model";
import { RIBS_PIT_OPTIONS, TRI_TIP_METHOD_PULL_F, ribsPlan, triTipPlan, wingsPlan } from "./plans";
import { RIBS_WRAPS, ownRibs, reviewCooks, ribsFinish, ribsSpread, spreadAnswer, triTipAfterWait, triTipCarryoverF } from "./review";

describe("ribsSpread", () => {
  const spread = ribsSpread();

  it("bounds every pit and wrap the ribs step offers", () => {
    for (const pitF of RIBS_PIT_OPTIONS) {
      for (const wrap of RIBS_WRAPS) {
        const { minutes } = ribsFinish(pitF, wrap);
        expect(minutes).toBeGreaterThanOrEqual(spread.fastest.minutes);
        expect(minutes).toBeLessThanOrEqual(spread.slowest.minutes);
      }
    }
    expect(spread.spreadMinutes).toBeCloseTo(spread.slowest.minutes - spread.fastest.minutes);
  });

  it("is fastest hot and foiled, slowest low and unwrapped", () => {
    expect(spread.fastest).toMatchObject({ pitF: 275, wrap: "foil" });
    expect(spread.slowest).toMatchObject({ pitF: 225, wrap: "none" });
  });

  it("matches the simulator for a single cook", () => {
    expect(ribsFinish(250, "paper").minutes).toBe(simulateCook(CUTS.ribs, ribsPlan(250, "paper")).totalMinutes);
  });

  it("makes 'an hour or more' the answer to the opening question", () => {
    expect(spread.spreadMinutes).toBeGreaterThanOrEqual(60);
    expect(spreadAnswer(spread.spreadMinutes)).toBe("hour-plus");
  });
});

describe("spreadAnswer", () => {
  it("sorts a spread into the three opening answers", () => {
    expect(spreadAnswer(8)).toBe("minutes");
    expect(spreadAnswer(35)).toBe("half-hour");
    expect(spreadAnswer(60)).toBe("hour-plus");
  });
});

describe("reviewCooks", () => {
  it("draws the lesson's plans, marked as not the learner's, when nothing was cooked", () => {
    const [wings, ribs, tip] = reviewCooks({});
    expect([wings.own, ribs.own, tip.own]).toEqual([false, false, false]);
    expect(wings.plan).toEqual(wingsPlan("low-then-hot"));
    expect(ribs.plan).toEqual(ribsPlan(250, "foil"));
    expect(tip.plan).toEqual(triTipPlan(TRI_TIP_METHOD_PULL_F));
  });

  it("re-simulates the learner's own choices, using the last wing plan", () => {
    const [wings, ribs, tip] = reviewCooks({ wings: ["low-then-hot", "low"], ribs: { pitF: 225, wrap: "none" }, triTip: 125 });
    expect([wings.own, ribs.own, tip.own]).toEqual([true, true, true]);
    expect(wings.plan).toEqual(wingsPlan("low"));
    expect(ribs.result.totalMinutes).toBe(simulateCook(CUTS.ribs, ribsPlan(225, "none")).totalMinutes);
    expect(tip.result.pulledAtF).toBe(125);
  });

  it("mixes own cooks and plans", () => {
    const [wings, ribs, tip] = reviewCooks({ ribs: { pitF: 275, wrap: "paper" } });
    expect([wings.own, ribs.own, tip.own]).toEqual([false, true, false]);
  });

  it("treats saved values the steps never offer as skipped", () => {
    const [, ribs, tip] = reviewCooks({ ribs: { pitF: 90, wrap: "foil" }, triTip: 300 });
    expect(ribs.own).toBe(false);
    expect(ribs.plan).toEqual(ribsPlan(250, "foil"));
    expect(tip.own).toBe(false);
    expect(ownRibs({ ribs: { pitF: 90, wrap: "foil" } })).toBeNull();
  });

  it("ends every cook at its pull temperature, at three different times", () => {
    const cooks = reviewCooks({});
    for (const c of cooks) expect(c.result.pulledAtF).toBe(c.plan.pullAtF);
    expect(new Set(cooks.map((c) => Math.round(c.result.totalMinutes))).size).toBe(3);
  });
});

describe("tri-tip carryover helpers", () => {
  it("sums the rest, the sear and the rest after it", () => {
    const c = CUTS["tri-tip"].carryoverF;
    expect(triTipCarryoverF()).toBe(c.lowHeat + c.sear + c.afterSearRest);
    expect(simulateCook(CUTS["tri-tip"], triTipPlan(112)).finalCoreF).toBe(112 + triTipCarryoverF());
  });

  it("reads higher after a wait, and the same with no wait", () => {
    expect(triTipAfterWait(112, 0)).toBeGreaterThanOrEqual(112);
    expect(triTipAfterWait(112, 0)).toBeLessThanOrEqual(113);
    expect(triTipAfterWait(112, 20)).toBeGreaterThan(120);
    expect(triTipAfterWait(112, 20)).toBeLessThan(135);
  });
});
