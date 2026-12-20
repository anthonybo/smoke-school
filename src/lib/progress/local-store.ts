import { isStepId } from "@/content/steps";
import type { ProgressStore } from "./store";
import { PROGRESS_VERSION, cleanNotes, type Progress } from "./types";

export const STORAGE_KEY = "smoke-school:progress";

function isProgress(value: unknown): value is Progress {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    v.version === PROGRESS_VERSION &&
    typeof v.lastStep === "string" &&
    isStepId(v.lastStep) &&
    Array.isArray(v.completed) &&
    v.completed.every((s) => typeof s === "string" && isStepId(s))
  );
}

export class LocalProgressStore implements ProgressStore {
  constructor(private readonly storage: Storage | undefined = globalThis.localStorage) {}

  async load(): Promise<Progress | null> {
    try {
      const raw = this.storage?.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed: unknown = JSON.parse(raw);
      if (isProgress(parsed)) return { ...parsed, notes: cleanNotes(parsed.notes) };
      this.storage?.removeItem(STORAGE_KEY);
      return null;
    } catch {
      // Private mode, quota, or corrupt JSON: start fresh rather than fail the lesson.
      return null;
    }
  }

  async save(progress: Progress): Promise<void> {
    try {
      this.storage?.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Storage unavailable: progress just isn't kept between visits.
    }
  }

  async clear(): Promise<void> {
    try {
      this.storage?.removeItem(STORAGE_KEY);
    } catch {
      // Nothing to clear.
    }
  }
}
