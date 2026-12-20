import type { TermId } from "@/content/basics";
import type { OpeningGuess } from "@/lib/progress/types";

/** Basics is finished once the opening guess is made and every term has been opened. Nothing is locked before that. */
export function basicsDone(opening: OpeningGuess | undefined, seen: readonly TermId[], all: readonly TermId[]): boolean {
  return opening !== undefined && all.every((id) => seen.includes(id));
}

/** Adds a term to the ones already opened, keeping the order they were opened in. */
export function markSeen(seen: readonly TermId[], id: TermId): TermId[] {
  return seen.includes(id) ? [...seen] : [...seen, id];
}

/**
 * Which tab an arrow key moves to (tabs pattern: Left/Right and Up/Down wrap round, Home and End jump).
 * Returns null for any other key, so it is left alone.
 */
export function tabForKey(key: string, index: number, count: number): number | null {
  switch (key) {
    case "ArrowRight":
    case "ArrowDown":
      return (index + 1) % count;
    case "ArrowLeft":
    case "ArrowUp":
      return (index - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}
