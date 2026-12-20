// The lesson's steps, in order. Ids only: titles and other words live in src/content/steps.ts.
export const STEP_IDS = ["basics", "wings", "ribs", "tri-tip", "slice", "check"] as const;
export type StepId = (typeof STEP_IDS)[number];

export function isStepId(value: string): value is StepId {
  return (STEP_IDS as readonly string[]).includes(value);
}

export function stepIndex(id: StepId): number {
  return STEP_IDS.indexOf(id);
}
