import type { StepId } from "@/content/steps";

export const PROGRESS_VERSION = 1;

export interface Progress {
  /** A stored progress with any other version is discarded, never half-loaded. */
  version: typeof PROGRESS_VERSION;
  lastStep: StepId;
  completed: StepId[];
  updatedAt: string;
}
