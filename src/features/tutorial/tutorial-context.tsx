"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { STEP_IDS, type StepId } from "@/content/steps";
import { clearCount, getProgressStore } from "@/lib/progress/store";
import { PROGRESS_VERSION, type Notes } from "@/lib/progress/types";
import { initialTutorialState, tutorialReducer } from "./tutorial-reducer";

interface TutorialContextValue {
  completed: StepId[];
  complete: (step: StepId) => void;
  /** What the learner guessed and chose so far; later steps come back to it. */
  notes: Notes;
  /** Records a guess or a cook choice (merged into notes and saved). */
  note: (patch: Partial<Notes>) => void;
  reset: () => void;
  /** Says a line through the one always-mounted status region (WCAG 4.1.3). */
  announce: (text: string) => void;
  guideHidden: boolean;
  setGuideHidden: (hidden: boolean) => void;
  /** Records the step being viewed, for "Continue at …". */
  visit: (step: StepId) => void;
  /**
   * True when the learner has just moved to a different step (focus its heading then); false on the
   * first step shown, so page load doesn't steal focus. Idempotent per step, so React's dev double
   * effects can't trip it.
   */
  arrivedAt: (step: StepId) => boolean;
  /** Bumped by reset(): steps key on it, so every step's local state starts fresh. */
  generation: number;
}

/** The path the browser loaded the document at (client navigations don't change it). */
function landingPath(): string | null {
  const entry = performance.getEntriesByType("navigation")[0];
  return entry ? new URL(entry.name).pathname : null;
}

const TutorialContext = createContext<TutorialContextValue | null>(null);

export function TutorialProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(tutorialReducer, initialTutorialState);
  const [message, setMessage] = useState("");
  const [guideHidden, setGuideHidden] = useState(false);
  const lastStep = useRef<StepId>("basics");
  const lastSeen = useRef<StepId | null>(null);
  const [generation, setGeneration] = useState(0);
  const seenClears = useRef(clearCount());

  // Fetch every step ahead of time (six small static pages). A <Link> only prefetches once it scrolls into
  // view, so a quick scroll-and-click on "Next" used to wait for the step and flash the loading placeholder.
  const router = useRouter();
  useEffect(() => {
    for (const id of STEP_IDS) router.prefetch(`/learn/${id}`);
  }, [router]);

  useEffect(() => {
    let live = true;
    void getProgressStore()
      .load()
      .then((p) => {
        if (live) dispatch({ type: "loaded", completed: p?.completed ?? [], notes: p?.notes ?? {} });
      });
    return () => {
      live = false;
    };
  }, []);

  const persist = useCallback((completed: StepId[], notes: Notes) => {
    if (seenClears.current !== clearCount()) {
      // Progress was cleared on the home page while this (hidden, still mounted) lesson kept its old
      // state. Start fresh instead of saving the old progress back; the reset then saves itself.
      seenClears.current = clearCount();
      dispatch({ type: "reset" });
      setGeneration((g) => g + 1);
      return;
    }
    void getProgressStore().save({
      version: PROGRESS_VERSION,
      lastStep: lastStep.current,
      completed,
      notes,
      updatedAt: new Date().toISOString(),
    });
  }, []);

  useEffect(() => {
    if (state.loaded) persist(state.completed, state.notes);
  }, [state, persist]);

  const announce = useCallback((text: string) => {
    // Clear first so the same sentence twice is still announced.
    setMessage("");
    window.setTimeout(() => setMessage(text), 60);
  }, []);

  const value = useMemo<TutorialContextValue>(
    () => ({
      completed: state.completed,
      complete: (step) => dispatch({ type: "complete", step }),
      notes: state.notes,
      note: (patch) => dispatch({ type: "note", patch }),
      reset: () => {
        // The persist effect then saves the cleared state with lastStep "basics", so nothing offers
        // "Continue at …" afterwards (it used to save the old step straight back).
        lastStep.current = "basics";
        dispatch({ type: "reset" });
        setGeneration((g) => g + 1);
      },
      announce,
      guideHidden,
      setGuideHidden,
      visit: (step) => {
        lastStep.current = step;
        if (state.loaded) persist(state.completed, state.notes);
      },
      arrivedAt: (step) => {
        const previous = lastSeen.current;
        lastSeen.current = step;
        // First step shown: focus it only if we got here by a link inside the app (e.g. from the home
        // page), not on a fresh page load, where focus belongs at the top of the document.
        if (previous === null) return window.location.pathname !== landingPath();
        return previous !== step;
      },
      generation,
    }),
    [state, announce, guideHidden, persist, generation],
  );

  return (
    <TutorialContext value={value}>
      {children}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {message}
      </div>
    </TutorialContext>
  );
}

export function useTutorial(): TutorialContextValue {
  const ctx = useContext(TutorialContext);
  if (!ctx) throw new Error("useTutorial must be used inside <TutorialProvider>");
  return ctx;
}
