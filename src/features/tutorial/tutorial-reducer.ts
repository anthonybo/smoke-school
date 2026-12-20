import { STEP_IDS, type StepId } from "@/content/steps";
import type { Notes } from "@/lib/progress/types";

export interface TutorialState {
  completed: StepId[];
  /** The learner's guesses and cook choices (see Notes). */
  notes: Notes;
  /** True once saved progress has been read (or found missing); avoids saving over it first. */
  loaded: boolean;
}

export type TutorialAction =
  | { type: "loaded"; completed: StepId[]; notes?: Notes }
  | { type: "note"; patch: Partial<Notes> }
  | { type: "complete"; step: StepId }
  | { type: "reset" };

export const initialTutorialState: TutorialState = { completed: [], notes: {}, loaded: false };

export function tutorialReducer(state: TutorialState, action: TutorialAction): TutorialState {
  switch (action.type) {
    case "loaded": {
      const merged = new Set([...action.completed, ...state.completed]);
      // Anything noted before the load finished wins over the stored copy.
      return { completed: STEP_IDS.filter((s) => merged.has(s)), notes: { ...action.notes, ...state.notes }, loaded: true };
    }
    case "complete":
      if (state.completed.includes(action.step)) return state;
      return {
        ...state,
        completed: STEP_IDS.filter((s) => s === action.step || state.completed.includes(s)),
      };
    case "note":
      return { ...state, notes: { ...state.notes, ...action.patch } };
    case "reset":
      return { completed: [], notes: {}, loaded: true };
  }
}
