import { quizText, ribsSetting } from "@/content/quiz";
import type { OpeningGuess } from "@/lib/progress/types";
import { formatDuration } from "@/lib/sim/format";
import type { RibsFinish, RibsSpread } from "@/lib/sim/review";
import { openingAnswer } from "./opening-answer";

interface Props {
  guess: OpeningGuess | undefined;
  spread: RibsSpread;
  /** The learner's own ribs cook, if they ran one. */
  own: RibsFinish | null;
}

/** The opening question, answered with the simulator's own range of rib finish times. */
export function GuessBack({ guess, spread, own }: Props) {
  const t = quizText.guess;
  const bars = [
    { key: "fastest", label: t.fastest, cook: spread.fastest, own: false },
    ...(own ? [{ key: "own", label: t.yours, cook: own, own: true }] : []),
    { key: "slowest", label: t.slowest, cook: spread.slowest, own: false },
  ];
  return (
    <section aria-labelledby="guess-title" className="min-w-0">
      <h2 id="guess-title" className="font-display text-3xl uppercase sm:text-4xl">
        {t.title}
      </h2>
      <div className="paper toner-shadow mt-3 grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-6 p-5 sm:p-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center">
        <div>
          <p className="text-lg leading-snug font-extrabold">{t.question}</p>
          {guess ? (
            <p data-testid="guessed" className="mt-2">
              {t.guessed(guess)}
            </p>
          ) : null}
          <p className="mt-4 text-xs font-extrabold tracking-wide uppercase">{t.answerLabel}</p>
          <p data-testid="spread" className="font-display text-5xl leading-none uppercase sm:text-6xl">
            {t.apart(spread.spreadMinutes)}
          </p>
          <p className="mt-3 font-extrabold">{t.answer(openingAnswer(spread.spreadMinutes))}</p>
        </div>
        <div className="min-w-0">
          <p>{t.same}</p>
          <ul className="mt-4 grid gap-4">
            {bars.map((b) => (
              <li key={b.key} data-testid={`finish-${b.key}`}>
                <p className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3">
                  <span>
                    <span className="font-extrabold">{b.label}:</span> {ribsSetting(b.cook.pitF, b.cook.wrap)}
                  </span>
                  <span className="font-display text-2xl leading-none whitespace-nowrap">{formatDuration(b.cook.minutes)}</span>
                </p>
                {/* Length is the cook's time on one shared scale; the words above carry the same numbers. */}
                <div aria-hidden="true" className="mt-1.5">
                  <div
                    className={b.own ? "border-ink h-5 border-4" : "bg-ink h-5"}
                    style={{ width: `${(b.cook.minutes / spread.slowest.minutes) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="border-ink border-t-3 pt-4 text-lg leading-snug font-extrabold lg:col-span-2">{t.lesson}</p>
      </div>
    </section>
  );
}
