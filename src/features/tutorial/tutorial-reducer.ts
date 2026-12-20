import { STEP_IDS, type StepId } from "@/content/steps";

export interface TutorialState {
  completed: StepId[];
  /** True once saved progress has been read (or found missing); avoids saving over it first. */
  loaded: boolean;
}

export type TutorialAction =
  | { type: "loaded"; completed: StepId[] }
  | { type: "complete"; step: StepId }
  | { type: "reset" };

export const initialTutorialState: TutorialState = { completed: [], loaded: false };

export function tutorialReducer(state: TutorialState, action: TutorialAction): TutorialState {
  switch (action.type) {
    case "loaded": {
      const merged = new Set([...action.completed, ...state.completed]);
      return { completed: STEP_IDS.filter((s) => merged.has(s)), loaded: true };
    }
    case "complete":
      if (state.completed.includes(action.step)) return state;
      return {
        ...state,
        completed: STEP_IDS.filter((s) => s === action.step || state.completed.includes(s)),
      };
    case "reset":
      return { completed: [], loaded: true };
  }
}
