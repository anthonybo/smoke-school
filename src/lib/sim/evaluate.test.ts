import { CUTS } from "./cuts";
import { evaluateRibs, evaluateTriTip, evaluateWings } from "./evaluate";
import { simulateCook } from "./model";
import { ribsPlan, triTipPlan, wingsPlan } from "./plans";

describe("evaluate", () => {
  it("wings: finishing hot is crisp; low-only is rubbery", () => {
    const hot = evaluateWings(CUTS.wings, simulateCook(CUTS.wings, wingsPlan("low-then-hot")));
    const low = evaluateWings(CUTS.wings, simulateCook(CUTS.wings, wingsPlan("low")));
    expect(hot.verdict).toBe("Crisp skin");
    expect(low.verdict).toBe("Rubbery skin");
    expect(low.next).toMatch(/425°F/);
  });

  it("ribs: done is decided by the bend test, not temperature alone", () => {
    const plan = ribsPlan(250, "foil");
    const fb = evaluateRibs(CUTS.ribs, plan, simulateCook(CUTS.ribs, plan), "foil");
    expect(fb.what).toMatch(/bends/);
  });

  it("ribs: names the stall when unwrapped and suggests a wrap", () => {
    const plan = ribsPlan(250, "none");
    const fb = evaluateRibs(CUTS.ribs, plan, simulateCook(CUTS.ribs, plan), "none");
    expect(fb.why).toMatch(/stall/);
    expect(fb.next).toMatch(/wrap/i);
  });

  it("ribs: a pit too low never gets tender", () => {
    const plan = ribsPlan(190, "foil");
    const fb = evaluateRibs(CUTS.ribs, plan, simulateCook(CUTS.ribs, plan), "foil");
    expect(fb.verdict).toBe("Not done");
  });

  it.each([
    [100, "Rare"],
    [112, "Medium-rare"],
    [125, "Medium, USDA safe"],
    [135, "Overshot"],
  ])("tri-tip: pulling at %i°F ends %s", (pull, verdict) => {
    const fb = evaluateTriTip(CUTS["tri-tip"], simulateCook(CUTS["tri-tip"], triTipPlan(pull)));
    expect(fb.verdict).toBe(verdict);
  });
});

describe("tri-tip grading has no gaps", () => {
  it("every final temperature from 110 to 170°F gets the right band", () => {
    const cut = CUTS["tri-tip"];
    for (let final = 110; final <= 170; final++) {
      const r = { ...simulateCook(cut, triTipPlan(112)), pulledAtF: final - 20, finalCoreF: final };
      const { verdict } = evaluateTriTip(cut, r);
      const want = final < 127 ? /^Rare$/ : final <= 138 ? /^Medium-rare$/ : final <= 150 ? /^Medium(, USDA safe)?$/ : /^Overshot$/;
      expect(verdict, `${final}°F`).toMatch(want);
    }
  });
});

describe("wings, once both plans are cooked", () => {
  it("stops telling the learner to try the other plan", () => {
    const run = simulateCook(CUTS.wings, wingsPlan("low"));
    expect(evaluateWings(CUTS.wings, run).next).toMatch(/finish hot/);
    expect(evaluateWings(CUTS.wings, run, true).next).toMatch(/cooked both/);
    expect(evaluateWings(CUTS.wings, simulateCook(CUTS.wings, wingsPlan("low-then-hot")), true).next).not.toMatch(/Try the low-only/);
  });
});
