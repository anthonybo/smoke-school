import type { CutId, CutProfile } from "./types";

// τ values are fitted so the model lands near the sourced cook times in docs/research/method.md.
// They are a teaching approximation, not a cooking timer. See model.test.ts for the calibration checks.
export const CUTS: Record<CutId, CutProfile> = {
  wings: {
    id: "wings",
    name: "Party wings",
    startTempF: 38,
    // 90 min: inside the sourced 60–90 fit; ~1 h for 250→425°F and ~1.5 h low-only (165°F at ~80 min).
    tauMinutes: 90,
    carryoverF: { lowHeat: 2, sear: 0, afterSearRest: 0 },
    targets: { safeF: 165, idealF: [175, 190] },
  },
  ribs: {
    id: "ribs",
    name: "Baby back ribs",
    startTempF: 38,
    tauMinutes: 143,
    // Mild, as the research says for ribs ("slow creep, not flat for hours"); it starts near 155°F
    // (ThermoWorks: ~160°F). At 250°F skipping the wrap adds ~35–40 min (research: 30–60+).
    stall: { fromF: 155, toF: 172, strength: 0.65 },
    carryoverF: { lowHeat: 2, sear: 0, afterSearRest: 0 },
    targets: { safeF: 145, idealF: [195, 203] },
  },
  "tri-tip": {
    id: "tri-tip",
    name: "Tri-tip",
    startTempF: 38,
    tauMinutes: 140,
    carryoverF: { lowHeat: 3, sear: 12, afterSearRest: 5 },
    targets: { safeF: 145, idealF: [130, 135] },
  },
};
