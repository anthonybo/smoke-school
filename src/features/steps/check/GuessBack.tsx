import { RECIPE_MINUTES } from "@/content/basics";
import { quizText, ribsSetting } from "@/content/quiz";
import type { OpeningGuess } from "@/lib/progress/types";
import type { RibsFinish, RibsSpread } from "@/lib/sim/review";
import { openingAnswer } from "./opening-answer";

interface Props {
  guess: OpeningGuess | undefined;
  spread: RibsSpread;
  /** The learner's own ribs cook, if they ran one. */
  own: RibsFinish | null;
}

/**
 * The opening question, answered in its own terms: how far from the recipe's 5 hours did rib cooks
 * finish? One figure (the furthest any was off), then each cook as a bar against a line at the
 * recipe's time, with how far before or after it finished written under it.
 */
export function GuessBack({ guess, spread, own }: Props) {
  const t = quizText.guess;
  const rows = [
    { key: "fastest", label: t.fastest, cook: spread.fastest, own: false },
    ...(own ? [{ key: "own", label: t.yours, cook: own, own: true }] : []),
    { key: "slowest", label: t.slowest, cook: spread.slowest, own: false },
  ];
  const furthest = Math.max(...rows.map((r) => Math.abs(r.cook.minutes - RECIPE_MINUTES)));
  // One scale for every bar: long enough for the slowest cook and for the recipe's line.
  const scale = Math.max(RECIPE_MINUTES, ...rows.map((r) => r.cook.minutes));
  const recipeAt = `${(RECIPE_MINUTES / scale) * 100}%`;
  return (
    <section aria-labelledby="guess-title" className="min-w-0">
      <h2 id="guess-title" className="font-display text-3xl uppercase sm:text-4xl">
        {t.title}
      </h2>
      <div className="paper toner-shadow mt-3 grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-6 p-5 sm:p-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center">
        <div>
          <p className="text-xl leading-snug font-extrabold">{t.question}</p>
          {guess ? (
            <p data-testid="guessed" className="mt-2 text-lg">
              {t.guessed(guess)}
            </p>
          ) : null}
          <p className="mt-5 text-xs font-extrabold tracking-wide uppercase">{t.answerLabel}</p>
          <p data-testid="off" className="bg-flyer border-ink font-display mt-1 inline-block border-[3px] px-3 py-1 text-4xl leading-none uppercase sm:text-5xl">
            {t.off(furthest)}
          </p>
          <p className="mt-3 text-lg font-extrabold">{t.answer(openingAnswer(furthest))}</p>
        </div>
        <div className="min-w-0">
          <p>{t.intro}</p>
          {/* The recipe's time, marked once above the bars; each bar repeats the line. */}
          <div aria-hidden="true" className="relative mt-4 h-6">
            <span className="bg-ink text-flyer font-display absolute top-0 -translate-x-full px-2 py-0.5 text-xs tracking-wide whitespace-nowrap uppercase" style={{ left: recipeAt }}>
              {t.recipe}
            </span>
          </div>
          <ul className="mt-1 grid gap-4">
            {rows.map((r) => (
              <li key={r.key} data-testid={`finish-${r.key}`}>
                <p className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3">
                  <span>
                    <span className="font-extrabold">{r.label}:</span> {ribsSetting(r.cook.pitF, r.cook.wrap)}
                  </span>
                  <span className="font-display text-xl leading-none whitespace-nowrap">{t.doneAt(r.cook.minutes)}</span>
                </p>
                {/* The bar is the cook's time; the dashed line is the recipe's (with a paper edge, so it
                    shows over a bar that runs past it). The sentence under it says the same in words. */}
                <div aria-hidden="true" className="relative mt-1.5">
                  <div className={r.own ? "border-ink bg-flyer h-5 border-4" : "bg-ink h-5"} style={{ width: `${(r.cook.minutes / scale) * 100}%` }} />
                  <span className="border-ink absolute -top-1.5 -bottom-1.5 border-l-[3px] border-dashed shadow-[0_0_0_2px_var(--color-paper)]" style={{ left: recipeAt }} />
                </div>
                <p className="mt-1.5 font-extrabold">{t.versus(r.cook.minutes)}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="border-ink border-t-3 pt-4 text-lg leading-snug font-extrabold lg:col-span-2">{t.lesson}</p>
      </div>
    </section>
  );
}
