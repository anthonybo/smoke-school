"use client";

import { useEffect, useRef, useState } from "react";
import { type GuessOutcome, cookText, guessText } from "@/content/cooks";
import type { StepId } from "@/content/steps";
import { useTutorial } from "@/features/tutorial/tutorial-context";
import type { Feedback } from "@/lib/sim/evaluate";
import type { CookResult } from "@/lib/sim/types";
import { useCookPlayback } from "./use-cook-playback";

/** "plan": the decision and Start. "guess": the decision is folded away and one guess is asked. */
type CookStageId = "plan" | "guess";

interface Options<O extends { value: string }> {
  stepId: StepId;
  /** The cook for the decision on screen, or null while the decision is incomplete. */
  cook: CookResult | null;
  /** Said instead of cooking when there is no decision yet (steps that always have one leave it out). */
  needDecision?: string;
  /** The Start button's words until there is a decision: it says what is missing instead of looking ready. */
  needDecisionLabel?: string;
  /** The guess question, for the announcement when it appears. */
  question: string;
  evaluate: (result: CookResult) => Feedback;
  /** The guess against a finished cook. Asked for every cook once a guess exists. */
  outcome: (guess: O, result: CookResult) => GuessOutcome;
  /** A cook finished (on screen or not): record the choice. */
  onCooked: (result: CookResult) => void;
}

/**
 * Predict, observe, explain, shared by the three cook steps. The first Start on a step asks for one
 * guess instead of cooking; "Cook it" then runs the cook, and the result leads with the guess. Later
 * cooks start straight away (retrying stays cheap) and keep measuring against that first guess.
 */
export function usePredictedCook<O extends { value: string }>({
  stepId,
  cook,
  needDecision,
  needDecisionLabel,
  question,
  evaluate,
  outcome,
  onCooked,
}: Options<O>) {
  const { complete, announce } = useTutorial();
  const [stage, setStage] = useState<CookStageId>("plan");
  /** True from the first cook on: the question is not asked twice. */
  const [asked, setAsked] = useState(false);
  const [guess, setGuess] = useState<O | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [guessOutcome, setGuessOutcome] = useState<GuessOutcome | null>(null);
  const [ghost, setGhost] = useState<CookResult | null>(null);
  const [nudge, setNudge] = useState<string | null>(null);
  const [planNudged, setPlanNudged] = useState(false);
  const planRef = useRef<HTMLDivElement>(null);
  const guessRef = useRef<HTMLDivElement>(null);
  /** Set by the learner's own action; the effect below moves focus once the new stage is on screen. */
  const focusNext = useRef<CookStageId | null>(null);

  const { result, index, sample, status, play, clear } = useCookPlayback((r, offScreen) => {
    const fb = evaluate(r);
    const oc = guess ? outcome(guess, r) : null;
    setFeedback(fb);
    setGuessOutcome(oc);
    setStage("plan");
    complete(stepId);
    onCooked(r);
    if (offScreen) return;
    const guessLine = oc ? ` ${guessText.heading}: ${oc.guess} ${oc.actual} ${oc.cause}` : "";
    announce(`${cookText.finished(fb.verdict)}${guessLine} ${fb.what}`);
  });

  // Focus follows the learner's own Start or Change to the controls that replaced the ones they used.
  useEffect(() => {
    const target = focusNext.current;
    focusNext.current = null;
    if (!target) return;
    const root = (target === "guess" ? guessRef : planRef).current;
    (root?.querySelector<HTMLInputElement>("input:checked") ?? root?.querySelector<HTMLInputElement>("input"))?.focus();
  }, [stage]);

  function start() {
    if (!cook) {
      if (needDecision) {
        // Announced, ringed and focused, but Pip keeps his line: it holds the step's goal, and swapping
        // it for a shorter one moved the page on a phone.
        setPlanNudged(true);
        announce(needDecision);
        // Take them to what is missing: the first option of the decision.
        planRef.current?.querySelector<HTMLInputElement>("input")?.focus();
      }
      return;
    }
    if (!asked && stage === "plan") {
      setNudge(null);
      setStage("guess");
      focusNext.current = "guess";
      announce(guessText.announce(question));
      return;
    }
    if (!asked && !guess) {
      setNudge(guessText.needGuess);
      announce(guessText.needGuess);
      // Take them to what is missing: the first guess option.
      guessRef.current?.querySelector<HTMLInputElement>("input")?.focus();
      return;
    }
    setNudge(null);
    setAsked(true);
    if (result) setGhost(result);
    setFeedback(null);
    setGuessOutcome(null);
    announce(cookText.started);
    play(cook);
  }

  /** The decision changed. Before the first cook the guess was about the old decision, so it goes too. */
  function decided() {
    setNudge(null);
    setPlanNudged(false);
    if (!asked) {
      setGuess(null);
      setStage("plan");
    }
    // After a finished cook: back to "ready", keeping the old run as the dotted "Last cook" line.
    if (status === "done" && result) {
      setGhost(result);
      setFeedback(null);
      setGuessOutcome(null);
      clear();
    }
  }

  /** "Change" on the folded plan: back to the decision, keeping the guess if the decision stays. */
  function change() {
    setNudge(null);
    setStage("plan");
    focusNext.current = "plan";
  }

  function pick(option: O) {
    setGuess(option);
    setNudge(null);
  }

  const guessing = stage === "guess";
  const needsDecision = !cook && status !== "running";
  const needsGuess = guessing && status === "idle" && !guess;
  return {
    stage,
    status,
    result,
    index,
    sample,
    feedback,
    guessOutcome,
    ghost,
    guess,
    asked,
    /** What Pip's bubble must say right now, if anything: a nudge, or the line for the guess stage. */
    prompt: nudge ?? (guessing && status === "idle" ? guessText.pip : null),
    startLabel: needsDecision ? needDecisionLabel : guessing && status !== "running" ? (guess ? guessText.cookIt : guessText.pickFirst) : undefined,
    /** A decision or a guess is still missing: Start is drawn as not ready and says which. */
    notReady: needsDecision || needsGuess,
    /** Start was pressed without a decision: ring the decision. */
    nudgedPlan: needsDecision && planNudged,
    /** Start was pressed without a guess: ring the guess options. */
    nudged: nudge === guessText.needGuess,
    start,
    decided,
    change,
    pick,
    planRef,
    guessRef,
  };
}
