export type TermId = "pit" | "internal" | "stall" | "carryover";

export interface Term {
  id: TermId;
  term: string;
  body: string;
}

export const basicsText = {
  lead: "Smoking is cooking to temperature, not time. Two thermometers, two surprises.",
  pip: "Tap a word. I'll point at it.",
  allDone: "That's the vocabulary. Now let's cook.",
  grillLabel: "Pellet grill with the lid open, ribs on the grate, the pit temperature on the controller, and Pip the probe in the ribs showing their internal temperature",
};

export const TERMS: Term[] = [
  { id: "pit", term: "Pit temperature", body: "The air inside the grill. You set it on the controller. Low and slow is 225–275°F." },
  { id: "internal", term: "Internal temperature", body: "The middle of the meat, read by a probe in the thickest part. This tells you when it's done." },
  { id: "stall", term: "The stall", body: "Ribs can sit flat around 150–170°F for an hour or more: the surface sweats and cools itself. A wrap pushes through." },
  { id: "carryover", term: "Carryover", body: "Meat keeps rising after you pull it. On a big cut, a hot sear and rest can add 10–20°F, so pull it early. Small things like wings barely rise: pull them at the target." },
];
