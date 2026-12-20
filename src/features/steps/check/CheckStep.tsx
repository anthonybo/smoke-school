"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { QUESTIONS, quizText, type QuizQuestion } from "@/content/quiz";
import type { StepId } from "@/content/steps";
import { GuideBubble } from "@/features/simulator/GuideBubble";
import { useTutorial } from "@/features/tutorial/tutorial-context";
import type { Notes } from "@/lib/progress/types";
import { ownRibs, reviewCooks, ribsFinish, ribsSpread } from "@/lib/sim/review";
import { GuessBack } from "./GuessBack";
import { KeepCard } from "./KeepCard";
import { Question } from "./Question";
import { ThreeCooks } from "./ThreeCooks";

/**
 * The last step: four decisions first (retrieval before any summary), then the evidence, in order: the
 * opening guess answered, the learner's three cooks side by side, and a card to take to the grill.
 */
export function CheckStep({ stepId }: { stepId: StepId }) {
  const { complete, announce, reset, notes } = useTutorial();
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  /** Goes up on each answer that matches the method: Pip cheers. */
  const [cheer, setCheer] = useState(0);
  const [lastBest, setLastBest] = useState(false);
  const answered = QUESTIONS.filter((q) => answers[q.id]).length;
  const allAnswered = answered === QUESTIONS.length;
  const bestCount = QUESTIONS.filter((q) => answers[q.id] === q.answer).length;

  function answer(q: QuizQuestion, optionId: string) {
    const next = { ...answers, [q.id]: optionId };
    setAnswers(next);
    const option = q.options.find((o) => o.id === optionId);
    setLastBest(optionId === q.answer);
    if (optionId === q.answer) setCheer((c) => c + 1);
    const tag = optionId === q.answer ? quizText.tag.best : quizText.tag.other;
    const nowAll = QUESTIONS.every((x) => next[x.id]);
    // The reveal is announced once, on the answer that opens it; focus stays on the radio just used.
    announce(`${tag}: ${option?.explain ?? ""}${nowAll && !allAnswered ? ` ${quizText.revealed}` : ""}`);
    if (nowAll) complete(stepId);
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      <ol className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2 lg:gap-6">
        {QUESTIONS.map((q, i) => (
          <li key={q.id} className="min-w-0">
            <Question index={i} q={q} value={answers[q.id] ?? null} onAnswer={(v) => answer(q, v)} />
          </li>
        ))}
      </ol>
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-x-12 gap-y-4 lg:grid-cols-[auto_minmax(0,36rem)] lg:justify-start">
        <p data-testid="answered" className="font-display text-3xl leading-none uppercase sm:text-4xl">
          {quizText.count(answered, QUESTIONS.length)}
        </p>
        <GuideBubble text={allAnswered ? quizText.closing(bestCount, QUESTIONS.length) : quizText.pip} pip={{ mood: lastBest ? "happy" : "neutral", cheer }} />
      </div>
      {allAnswered ? <Reveal onStartOver={() => { reset(); router.push("/learn/basics"); }} notes={notes} /> : null}
    </div>
  );
}

function Reveal({ notes, onStartOver }: { notes: Notes; onStartOver: () => void }) {
  const spread = useMemo(() => ribsSpread(), []);
  const cooks = useMemo(() => reviewCooks(notes), [notes]);
  const own = useMemo(() => {
    const ribs = ownRibs(notes);
    return ribs ? ribsFinish(ribs.pitF, ribs.wrap) : null;
  }, [notes]);
  return (
    <div data-testid="reveal" className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-12">
      <GuessBack guess={notes.opening} spread={spread} own={own} />
      <ThreeCooks cooks={cooks} />
      <KeepCard onStartOver={onStartOver} />
    </div>
  );
}
