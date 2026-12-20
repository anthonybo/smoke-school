"use client";

import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import { ArrowIcon, TickIcon } from "@/components/ui/Icons";
import { type GuessOutcome, cookText, feedbackToneWord, guessText } from "@/content/cooks";
import { STEPS, stepIndex, type StepId } from "@/content/steps";
import { useReducedMotion } from "@/lib/a11y/use-reduced-motion";
import type { Feedback } from "@/lib/sim/evaluate";

/** One of a step's options on the result card: what it gave, if it has been cooked. */
export interface CookOptionRow {
  label: string;
  /** The result in a few words; null until that option has been cooked. */
  result: string | null;
  /** The cook this card is about. */
  current: boolean;
  /** The option the method uses. */
  pick: boolean;
}

interface Props {
  feedback: Feedback;
  step: StepId;
  /** The learner's guess against this cook. */
  guess?: GuessOutcome | null;
  /** This step's options side by side, with the method's pick marked and a line on why. */
  options?: { rows: CookOptionRow[]; why: string };
}

/**
 * The result of a cook, to be read at a glance: the verdict, one bold sentence, the figures that
 * matter, the guess against what happened, the options side by side with the method's pick marked,
 * then why and what to try. The stamp's word carries the tone, never colour alone.
 */
export function CookFeedback({ feedback, step, guess, options }: Props) {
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
    <section ref={ref} aria-labelledby={headingId} className="paper toner-shadow relative scroll-mb-4 p-5 sm:p-6">
      <p className="bg-ink text-flyer font-display absolute -top-4 left-4 -rotate-2 px-3 py-0.5 text-lg uppercase">
        {feedbackToneWord[feedback.tone]}
      </p>
      <h2 id={headingId} data-testid="result-heading" className="font-display mt-2 text-4xl leading-none uppercase sm:text-5xl">
        {feedback.verdict}
      </h2>
      <p data-testid="result-what" className="mt-2 max-w-4xl text-xl leading-snug font-extrabold">
        {feedback.what}
      </p>

      {/* The figures, largest thing on the card. The first is the outcome and gets the flyer's orange. */}
      <dl data-testid="result-stats" className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))]">
        {feedback.stats.map((s, i) => (
          <div key={s.label} className={`border-ink flex flex-col-reverse justify-end border-[3px] px-3 py-2 ${i === 0 ? "bg-flyer max-sm:col-span-full" : ""}`}>
            <dt className="text-xs font-extrabold tracking-wide uppercase">{s.label}</dt>
            <dd className={`font-display leading-none sm:text-4xl ${i === 0 ? "text-4xl" : "text-[1.7rem]"}`}>{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-6 lg:grid-cols-2">
        {guess ? (
          <div data-testid="result-guess">
            <h3 className="font-display text-2xl uppercase">{guessText.heading}</h3>
            <dl className="mt-2 grid grid-cols-2 gap-3">
              <div className="border-ink flex flex-col-reverse justify-end border-[3px] border-dashed px-3 py-2">
                <dt className="text-xs font-extrabold tracking-wide uppercase">{guess.figures.guessLabel}</dt>
                <dd className="font-display text-2xl leading-none">{guess.figures.guessed}</dd>
              </div>
              <div className="bg-ink text-paper border-ink flex flex-col-reverse justify-end border-[3px] px-3 py-2">
                <dt className="text-xs font-extrabold tracking-wide uppercase">{guess.figures.actualLabel}</dt>
                <dd className="text-flyer font-display text-2xl leading-none">{guess.figures.actual}</dd>
              </div>
            </dl>
            <p className="mt-2">{guess.cause}</p>
          </div>
        ) : null}

        {options ? (
          <div data-testid="result-options">
            <h3 className="font-display text-2xl uppercase">{cookText.compare.heading}</h3>
            <ul className="border-ink mt-2 border-[3px]">
              {options.rows.map((o) => (
                <li key={o.label} className={`border-ink flex flex-wrap items-center gap-x-3 gap-y-1 px-3 py-2 not-first:border-t-2 ${o.current ? "bg-flyer" : ""}`}>
                  <span className="font-display text-xl leading-none uppercase">{o.label}</span>
                  {o.pick ? (
                    <span className="bg-ink text-flyer font-display inline-flex items-center gap-1 px-2 py-0.5 text-sm tracking-wide uppercase">
                      <TickIcon className="size-3.5" />
                      {cookText.compare.pick}
                    </span>
                  ) : null}
                  {o.current ? <span className="border-ink border-2 px-1.5 text-xs font-extrabold uppercase">{cookText.compare.current}</span> : null}
                  <span className={`ml-auto text-right ${o.result ? "font-extrabold" : ""}`}>{o.result ?? cookText.compare.notCooked}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 font-bold">{options.why}</p>
          </div>
        ) : null}
      </div>

      <dl className="border-ink mt-6 grid gap-x-10 gap-y-3 border-t-[3px] border-dashed pt-4 sm:grid-cols-2">
        <div>
          <dt className="font-display text-xl uppercase">{cookText.result.why}</dt>
          <dd>{feedback.why}</dd>
        </div>
        <div>
          <dt className="font-display text-xl uppercase">{cookText.result.next}</dt>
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
