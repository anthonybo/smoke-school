"use client";

import { PictureChoice, type PictureOption } from "@/components/ui/PictureChoice";
import { guessText } from "@/content/cooks";

interface Props<T extends string> {
  /** The decision already made, in a few words: "Foil, pit at 250°F". */
  summary: string;
  onChange: () => void;
  /** The question; it is the fieldset's legend. */
  legend: string;
  /** Each option may carry a `hint`: a second, smaller line with the number the label stands for. */
  options: PictureOption<T>[];
  value: T | null;
  onPick: (value: T) => void;
  /** While the cook runs: the guess stays readable but can't be changed. */
  locked: boolean;
  guessRef: React.Ref<HTMLDivElement>;
  /** Start was pressed with no guess picked: ring the options. */
  nudged?: boolean;
}

/**
 * The guess stage of a cook step: the plan folds to one line with a way back, and one question takes
 * the decision's place, so the column is no taller than the plan stage.
 */
export function GuessPanel<T extends string>({ summary, onChange, legend, options, value, onPick, locked, guessRef, nudged }: Props<T>) {
  return (
    <div className="flex min-w-0 flex-col gap-3 short-xl:gap-2">
      <div className="paper flex min-h-11 items-stretch justify-between gap-3 pl-3">
        <p className="flex min-w-0 flex-wrap items-baseline gap-x-2 self-center py-1 text-sm leading-tight font-extrabold">
          <span className="font-display text-base uppercase">{guessText.plan}</span>
          <span>{summary}</span>
        </p>
        {locked ? null : (
          <button
            type="button"
            onClick={onChange}
            className="border-ink min-h-11 shrink-0 border-l-[3px] px-3 text-sm font-extrabold underline underline-offset-4"
          >
            {guessText.change}
            <span className="sr-only">{guessText.changeWhat}</span>
          </button>
        )}
      </div>
      <div ref={guessRef} className={`min-w-0 ${nudged ? "outline-ink outline-4 outline-offset-4 outline-dashed" : ""}`}>
        <PictureChoice<T> legend={legend} size="text" options={options} value={value} onChange={onPick} disabled={locked} />
      </div>
    </div>
  );
}
