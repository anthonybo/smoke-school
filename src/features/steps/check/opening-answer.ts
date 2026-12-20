import type { OpeningGuess } from "@/lib/progress/types";

/** Which of the three opening answers a spread of finish times (in minutes) supports. */
export function openingAnswer(spreadMinutes: number): OpeningGuess {
  if (spreadMinutes >= 60) return "hour-plus";
  return spreadMinutes >= 20 ? "half-hour" : "minutes";
}
