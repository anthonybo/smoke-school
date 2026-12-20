"use client";

import { useId } from "react";
import { TickIcon } from "./Icons";

export interface PictureOption<T extends string> {
  value: T;
  label: string;
  /** Decorative drawing; the label is the accessible name (WCAG 2.5.3). */
  picture?: React.ReactNode;
  hint?: string;
}

interface Props<T extends string> {
  legend: string;
  options: PictureOption<T>[];
  value: T | null;
  onChange: (value: T) => void;
  disabled?: boolean;
  /** Tile size: picture tiles or compact number tiles. */
  size?: "picture" | "compact";
}

/** Native radios in a fieldset, drawn as paper tiles. The chosen tile thickens, lifts and gets a tick. */
export function PictureChoice<T extends string>({
  legend,
  options,
  value,
  onChange,
  disabled,
  size = "picture",
}: Props<T>) {
  const name = useId();
  return (
    <fieldset disabled={disabled} className="min-w-0">
      <legend className="font-display mb-2 text-2xl uppercase">{legend}</legend>
      <div
        className={size === "picture" ? "grid gap-3" : "grid gap-2"}
        style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
      >
        {options.map((o) => {
          const checked = o.value === value;
          return (
            <label
              key={o.value}
              className={[
                "paper relative flex cursor-pointer flex-col items-center justify-end text-center leading-tight",
                "transition-transform duration-200 ease-(--ease-paper)",
                "has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-ink",
                "has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-70",
                size === "picture" ? "min-h-32 px-1 pt-2 pb-2 short-xl:min-h-26" : "min-h-14 px-1 py-2",
                checked ? "toner-shadow -translate-x-0.5 -translate-y-0.5 border-[5px]" : "",
              ].join(" ")}
            >
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={checked}
                onChange={() => onChange(o.value)}
                className="sr-only"
              />
              {o.picture ? (
                <span aria-hidden="true" className="mb-1 block w-full max-w-26">
                  {o.picture}
                </span>
              ) : null}
              <span
                className={size === "picture" ? "text-[0.95rem] font-extrabold" : "font-display text-xl"}
              >
                {o.label}
              </span>
              {o.hint ? <span className="text-xs font-bold">{o.hint}</span> : null}
              {checked ? (
                <span
                  aria-hidden="true"
                  className="bg-ink text-flyer absolute -top-3 -right-3 grid size-8 place-items-center rounded-full"
                >
                  <TickIcon className="size-5" />
                </span>
              ) : null}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
