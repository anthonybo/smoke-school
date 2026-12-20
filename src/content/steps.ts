export const STEP_IDS = ["basics", "wings", "ribs", "tri-tip", "slice", "check"] as const;
export type StepId = (typeof STEP_IDS)[number];

export interface StepMeta {
  id: StepId;
  /** Tab label. */
  short: string;
  /** Page heading (Anton caps on the flyer). */
  title: string;
  /** One instruction line under the title. */
  instruction: string;
}

export const STEPS: StepMeta[] = [
  { id: "basics", short: "Basics", title: "Smoke school basics", instruction: "Guess first. Then four words, and we cook." },
  { id: "wings", short: "Wings", title: "Wings: low, then hot", instruction: "Pick a plan, start the cook, then try the other." },
  { id: "ribs", short: "Ribs", title: "Ribs: beat the stall", instruction: "Set the pit, pick a wrap, start the cook." },
  { id: "tri-tip", short: "Tri-tip", title: "Tri-tip: pull it early", instruction: "Pick when to pull it before the sear." },
  { id: "slice", short: "Slice", title: "Slice it right", instruction: "Find where the grain turns, then slice across it." },
  { id: "check", short: "Check", title: "Quick check", instruction: "Four calls to make. No score, just the why." },
];

export function isStepId(value: string): value is StepId {
  return (STEP_IDS as readonly string[]).includes(value);
}

export function stepIndex(id: StepId): number {
  return STEP_IDS.indexOf(id);
}

export function getStep(id: StepId): StepMeta {
  return STEPS[stepIndex(id)]!;
}
