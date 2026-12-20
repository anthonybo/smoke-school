"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { TickIcon } from "@/components/ui/Icons";
import { QUESTIONS, quizText, type QuizQuestion } from "@/content/quiz";
import type { StepId } from "@/content/steps";
import { GuideBubble } from "@/features/simulator/GuideBubble";
import { useTutorial } from "@/features/tutorial/tutorial-context";

export function CheckStep({ stepId }: { stepId: StepId }) {
  const { complete, announce, reset } = useTutorial();
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const answered = QUESTIONS.filter((q) => answers[q.id]).length;
  const allAnswered = answered === QUESTIONS.length;
  const rightCount = QUESTIONS.filter((q) => answers[q.id] === q.answer).length;

  function answer(q: QuizQuestion, value: string) {
    const next = { ...answers, [q.id]: value };
    setAnswers(next);
    announce(`${value === q.answer ? "Right." : "Not quite."} ${q.explain}`);
    if (QUESTIONS.every((x) => next[x.id])) complete(stepId);
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(20rem,1fr)]">
      <ol className="grid gap-5">
        {QUESTIONS.map((q, i) => (
          <li key={q.id}>
            <Question index={i} q={q} value={answers[q.id] ?? null} onAnswer={(v) => answer(q, v)} />
          </li>
        ))}
      </ol>
      <div className="flex flex-col gap-5">
        <GuideBubble text={allAnswered ? quizText.closing(rightCount, QUESTIONS.length) : quizText.pip} />
        <p className="text-sm font-extrabold">
          {answered} of {QUESTIONS.length} answered
        </p>
        {allAnswered ? (
          <section aria-labelledby="summary-title" className="paper toner-shadow p-5">
            <h2 id="summary-title" className="font-display text-3xl uppercase">
              {quizText.summaryTitle}
            </h2>
            <ul className="mt-3 grid gap-2">
              {quizText.summary.map((line) => (
                <li key={line} className="flex gap-2">
                  <TickIcon className="mt-1 size-4 shrink-0" />
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/learn/ribs" prefetch className="border-ink min-h-12 border-4 px-4 py-2 font-extrabold">
                Cook the ribs again
              </Link>
              <button type="button" onClick={() => {
                  reset();
                  router.push("/learn/basics");
                }} className="min-h-12 px-2 font-extrabold underline underline-offset-4">
                Start over
              </button>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}

function Question({ index, q, value, onAnswer }: { index: number; q: QuizQuestion; value: string | null; onAnswer: (v: string) => void }) {
  const name = useId();
  const right = value === q.answer;
  return (
    <fieldset className="paper p-4 sm:p-5">
      <legend className="sr-only">
        Question {index + 1}: {q.prompt}
      </legend>
      <p aria-hidden="true" className="text-xl font-extrabold">
        <span className="font-display mr-2">{index + 1}.</span>
        {q.prompt}
      </p>
      <div className="mt-3 grid gap-2">
        {q.options.map((o) => (
          <label
            key={o.id}
            className={`border-ink flex min-h-11 cursor-pointer items-center gap-3 border-2 px-3 py-2 font-bold has-[:checked]:border-4 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink`}
          >
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onAnswer(o.id)} className="accent-ink size-5" />
            {o.label}
          </label>
        ))}
      </div>
      {value ? (
        <p className="mt-3 font-bold">
          <span className="font-display mr-2 uppercase">{right ? "Right." : "Not quite."}</span>
          {q.explain}
        </p>
      ) : null}
    </fieldset>
  );
}
