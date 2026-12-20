"use client";

import { useId } from "react";
import { PipAvatar } from "@/components/illustrations/Pip";
import { TickIcon } from "@/components/ui/Icons";
import { quizText, type QuizQuestion } from "@/content/quiz";
import { useTutorial } from "@/features/tutorial/tutorial-context";

interface Props {
  index: number;
  q: QuizQuestion;
  value: string | null;
  onAnswer: (optionId: string) => void;
}

/**
 * One decision: native radios in a fieldset. The chosen option opens its own explanation right under it,
 * so changing the answer swaps the why. The step announces the same words through the status region.
 */
export function Question({ index, q, value, onAnswer }: Props) {
  const name = useId();
  const { guideHidden } = useTutorial();
  return (
    <fieldset className="paper h-full min-w-0 p-4 sm:p-5">
      <legend className="sr-only">
        {quizText.question(index + 1, q.cut, q.prompt)}
      </legend>
      <div aria-hidden="true">
        <p className="flex items-center gap-3">
          <span className="font-display text-4xl leading-none">{index + 1}</span>
          <span className="bg-ink text-flyer font-display px-3 py-1 text-lg leading-tight tracking-wide uppercase">{q.cut}</span>
        </p>
        <p className="mt-3 text-lg leading-snug font-extrabold sm:text-xl">{q.prompt}</p>
      </div>
      <div className="mt-4 grid gap-2">
        {q.options.map((o) => {
          const checked = value === o.id;
          const best = o.id === q.answer;
          return (
            <div key={o.id}>
              <label className="border-ink has-[:focus-visible]:outline-ink flex min-h-12 cursor-pointer items-center gap-3 border-2 px-3 py-2 leading-snug font-bold has-[:checked]:border-4 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2">
                <input type="radio" name={name} value={o.id} checked={checked} onChange={() => onAnswer(o.id)} className="accent-ink size-5 shrink-0" />
                {o.label}
              </label>
              {checked ? (
                // Pip stands beside the explanation, in the card the learner is looking at (his bubble is
                // further down the page), and cheers when the choice is the method's.
                <div className="border-ink ml-3 flex items-start gap-3 border-l-4 py-2 pl-4">
                  <p data-testid="explain" className="min-w-0 flex-1 leading-snug">
                    <span className="font-display mr-2 inline-flex items-center gap-1.5 text-lg tracking-wide uppercase">
                      {best ? <TickIcon className="size-4" /> : null}
                      {best ? quizText.tag.best : quizText.tag.other}
                    </span>
                    {o.explain}
                  </p>
                  {guideHidden ? null : <PipAvatar mood={best ? "happy" : "neutral"} cheer={best ? 1 : 0} className="-my-1 -mr-2 h-12 w-auto shrink-0 sm:mr-0 sm:h-16" />}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
