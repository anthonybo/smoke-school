// Learner-facing words for the three cooks. Numbers come from docs/research/method.md.

/** Label for the large internal-temperature readout under the grill on narrower screens. */
export const insideLabel = "Inside the meat (Pip)";

/** The tag on a cook's result card: an outcome word, not a score (PRODUCT.md: no scores, no empty praise). */
export const feedbackToneWord = { good: "Result", close: "Close", off: "Try again" } as const;

export const ribsText = {
  intro: "Ribs stall around 150–170°F, often for an hour or more. Pick how you'll push through.",
  needWrap: "Pick a wrap first: foil, paper or none.",
  chartIdle: "Dashed line: the plan. The solid curve draws as the ribs cook.",
  chartRepeat: "Dotted line: your last cook. The solid curve draws as the ribs cook.",
  doneMark: "Check bend ~200°F",
  safeMark: "USDA 145°F + 3 min rest",
  safeMarkShort: "USDA 145°F",
  climbing: "Climbing. Watch my number.",
  stall: "Barely climbing? That's the stall. The meat is sweating.",
  wrapped: "Wrapped. No more sweating, so it climbs again.",
  grillLabel: "Pellet grill with the lid open, a rack of baby back ribs on the grate, and Pip the thermometer on the hopper with his probes in the ribs",
  idleLabel: "Pellet grill preheating with the lid open and an empty grate; Pip the thermometer waits on the hopper with his probes coiled",
};

export const triTipText = {
  intro: "Smoke at 225°F, then a hard sear. When do you pull it?",
  needPull: "Pick a pull temperature first.",
  climbing: "Low and slow. The sear comes after.",
  sear: "After the pull: tent it while the grill heats to 450–500°F, then sear 1–2 min a side.",
  chartDone: "The dotted tail after the pull is the sear and rest: carryover.",
  grillLabel: "Pellet grill with the lid open, a tri-tip on the grate, and Pip the thermometer on the hopper with his probes in the thickest part",
  idleLabel: "Pellet grill preheating with the lid open and an empty grate; Pip the thermometer waits on the hopper with his probes coiled",
  target: "Goal: medium-rare, 130–135°F after the sear",
  usda: "USDA: 145°F + 3-min rest for whole beef; medium-rare is below that.",
};

export const wingsText = {
  intro: "Same wings, same 175°F. Only the heat plan changes. Try both.",
  climbing: "Smoking low first. Raw meat takes smoke best.",
  heatingUp: "Climbing to 425°F. A pellet grill takes a few minutes to get there.",
  hot: "Grill's up to 425°F. That's what renders the skin.",
  chartIdle: "Dashed line: the plan. Both plans pull at 175°F.",
  chartRepeat: "Dotted line: your last cook. Both plans pull at 175°F.",
  grillLabel: "Pellet grill with the lid open, party wings on the grate, and Pip the thermometer on the hopper with his probes in the biggest pieces",
  idleLabel: "Pellet grill preheating with the lid open and an empty grate; Pip the thermometer waits on the hopper with his probes coiled",
};
