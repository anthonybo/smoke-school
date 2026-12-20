import { LocalProgressStore } from "./local-store";
import type { Progress } from "./types";

/** Async from the start so a server-backed store (Postgres via a route handler) can replace it. */
export interface ProgressStore {
  load(): Promise<Progress | null>;
  save(progress: Progress): Promise<void>;
  clear(): Promise<void>;
}

let store: ProgressStore | null = null;

export function getProgressStore(): ProgressStore {
  store ??= new LocalProgressStore();
  return store;
}

/**
 * Counts "Start over" from outside the lesson (the home page). Next keeps the /learn layout alive
 * but hidden while you're on the home page, so its provider checks this before saving anything and
 * resets itself instead of writing its old progress back.
 */
let clears = 0;

export function clearCount(): number {
  return clears;
}

export async function clearProgress(): Promise<void> {
  clears += 1;
  await getProgressStore().clear();
}
