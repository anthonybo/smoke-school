"use client";

import { useId } from "react";
import { TickIcon } from "@/components/ui/Icons";
import { guessText } from "@/content/cooks";

export interface GuessTile<T extends string> {
  value: T;
  label: string;
  /** A second, smaller line: the number the label stands for. */
  hint?: string;
}

interface Props<T extends string> {
  /** The decision already made, in a few words: "Foil, pit at 250°F". */
  summary: string;
  onChange: () => void;
  /** The question; it is the fieldset's legend. */
  legend: string;
  options: GuessTile<T>[];
  value: T | null;
  onPick: (value: T) => void;
  /** While the cook runs: the guess stays readable but can't be changed. */
  locked: boolean;
  guessRef: React.Ref<HTMLDivElement>;
}

/**
 * The guess stage of a cook step: the plan folds to one line with a way back, and one question takes
 * the decision's place, so the column is no taller than the plan stage. The tiles are PictureChoice's
 * compact paper tiles (native radios in a fieldset), with their words centred because they wrap.
 */
export function GuessPanel<T extends string>({ summary, onChange, legend, options, value, onPick, locked, guessRef }: Props<T>) {
  const name = useId();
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
      <div ref={guessRef} className="min-w-0">
        <fieldset disabled={locked} className="min-w-0">
          <legend className="font-display mb-2 text-2xl uppercase">{legend}</legend>
          <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
            {options.map((o) => {
              const checked = o.value === value;
              return (
                <label
                  key={o.value}
                  className={[
                    "paper relative flex min-h-14 cursor-pointer flex-col items-center justify-center text-center leading-tight",
                    "transition-transform duration-200 ease-(--ease-paper)",
                    "has-[:focus-visible]:outline-ink has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3",
                    "has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-70",
                    // The thicker border of the chosen tile comes out of its padding, so its words don't re-wrap.
                    checked ? "toner-shadow -translate-x-0.5 -translate-y-0.5 border-[5px] px-1.5 py-1" : "px-2 py-1.5",
                  ].join(" ")}
                >
                  <input type="radio" name={name} value={o.value} checked={checked} onChange={() => onPick(o.value)} className="sr-only" />
                  <span className="font-display text-lg leading-[1.1] sm:max-lg:text-xl xl:text-xl">{o.label}</span>
                  {o.hint ? <span className="text-xs font-bold">{o.hint}</span> : null}
                  {checked ? (
                    <span aria-hidden="true" className="bg-ink text-flyer absolute -top-4 -right-4 grid size-7 place-items-center rounded-full">
                      <TickIcon className="size-4" />
                    </span>
                  ) : null}
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>
    </div>
  );
}
