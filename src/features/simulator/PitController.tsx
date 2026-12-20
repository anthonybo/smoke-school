"use client";

import { useId } from "react";
import { speakTemp } from "@/lib/sim/format";

interface Props {
  value: number;
  options: readonly number[];
  onChange?: (value: number) => void;
  disabled?: boolean;
}

/**
 * The grill's own controller, as real radios. On wide screens it sits over the controller in the
 * drawing; on phones it sits under the grill.
 */
export function PitController({ value, options, onChange, disabled }: Props) {
  const name = useId();
  if (options.length <= 1) {
    // Fixed by the method: the drawing already shows it on wide screens; text for everyone else.
    return (
      <p className="bg-ink text-paper flex items-baseline justify-between rounded-lg px-4 py-2 font-extrabold xl:sr-only">
        <span>Pit temperature, set by the plan</span>
        <span className="font-display text-2xl">{value}°F</span>
      </p>
    );
  }
  return (
    <fieldset
      disabled={disabled || !onChange}
      className="bg-ink text-paper w-full rounded-lg p-2 xl:absolute xl:top-[48.3%] xl:left-[10.9%] xl:h-[21.3%] xl:w-[15.5%] short-xl:p-1"
    >
      <legend className="sr-only">Pit temperature</legend>
      <div aria-hidden="true" className="bg-paper text-ink mb-2 flex items-baseline justify-between rounded-sm px-2 xl:mb-1">
        <span className="text-[0.6rem] font-extrabold">PIT</span>
        <span className="font-display text-2xl xl:text-xl 2xl:text-2xl">{value}°F</span>
      </div>
      {/* Wraps instead of overlapping when users widen text spacing (WCAG 1.4.12). */}
      <div className="flex flex-wrap gap-1 short-xl:gap-0.5">
          {options.map((t) => (
            <label
              key={t}
              className={[
                "grid min-h-10 min-w-10 flex-1 xl:min-w-0 xl:text-xs 2xl:text-[0.8rem] cursor-pointer place-items-center has-[:disabled]:cursor-not-allowed rounded-sm border-2 text-sm font-extrabold xl:min-h-8",
                // The drawn controller is small on a short laptop screen: thinner keys, so "225" fits its key.
                "short-xl:border short-xl:text-[0.7rem]",
                "has-[:focus-visible]:outline-paper has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2",
                t === value ? "bg-paper text-ink border-paper" : "border-paper",
              ].join(" ")}
            >
              <input
                type="radio"
                name={name}
                value={t}
                checked={t === value}
                onChange={() => onChange?.(t)}
                aria-label={speakTemp(t)}
                className="sr-only"
              />
              <span aria-hidden="true">{t}</span>
            </label>
          ))}
      </div>
    </fieldset>
  );
}
