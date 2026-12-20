"use client";

import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import { ArrowIcon } from "@/components/ui/Icons";
import { type GuessOutcome, cookText, feedbackToneWord, guessText } from "@/content/cooks";
import { STEPS, stepIndex, type StepId } from "@/content/steps";
import { useReducedMotion } from "@/lib/a11y/use-reduced-motion";
import type { Feedback } from "@/lib/sim/evaluate";

interface Props {
  feedback: Feedback;
  step: StepId;
  /** The learner's guess against this cook; it leads, so the result is read against it. */
  guess?: GuessOutcome | null;
}

/** Your guess, what happened, why, what to try next. The stamp's word carries the tone, never colour alone. */
export function CookFeedback({ feedback, step, guess }: Props) {
  const next = STEPS[stepIndex(step) + 1];
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  // Three cook steps can be in the DOM at once (a step you leave is hidden, not removed), so no fixed id.
  const headingId = useId();
  const scrolledFor = useRef<Feedback | null>(null);
  // It appears when a cook ends, often below the fold: bring it into view, without moving focus. Once
  // per result: effects run again when a hidden step is shown, and coming back must not scroll the page.
  useEffect(() => {
    if (scrolledFor.current === feedback) return;
    scrolledFor.current = feedback;
    ref.current?.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
  }, [feedback, reduced]);
  return (
    <section ref={ref} aria-labelledby={headingId} className="paper toner-shadow relative scroll-mb-4 p-5">
      <p className="bg-ink text-flyer font-display absolute -top-4 left-4 -rotate-2 px-3 py-0.5 text-lg uppercase">
        {feedbackToneWord[feedback.tone]}
      </p>
      <h2 id={headingId} data-testid="result-heading" className="font-display mt-2 text-3xl uppercase">
        {feedback.verdict}
      </h2>
      <dl className="mt-2 grid gap-x-4 gap-y-2 sm:grid-cols-3">
        {guess ? (
          <div className="border-ink border-b-[3px] border-dashed pb-2 sm:col-span-3">
            <dt className="font-display text-xl uppercase">{guessText.heading}</dt>
            <dd>
              {guess.guess} {guess.actual} {guess.cause}
            </dd>
          </div>
        ) : null}
        <div>
          <dt className="font-extrabold">{cookText.result.what}</dt>
          <dd>{feedback.what}</dd>
        </div>
        <div>
          <dt className="font-extrabold">{cookText.result.why}</dt>
          <dd>{feedback.why}</dd>
        </div>
        <div>
          <dt className="font-extrabold">{cookText.result.next}</dt>
          <dd>{feedback.next}</dd>
        </div>
      </dl>
      {/* Scrolling the result into view can push the step row below the fold: the way on stays here. */}
      {next ? (
        <p className="mt-4 flex justify-end">
          <Link
            href={`/learn/${next.id}`}
            prefetch
            className="bg-ink text-flyer font-display border-ink flex min-h-12 items-center gap-2 border-4 px-4 py-2 text-xl uppercase"
          >
            {cookText.result.onTo(next.short)}
            <ArrowIcon dir="right" />
          </Link>
        </p>
      ) : null}
    </section>
  );
}
