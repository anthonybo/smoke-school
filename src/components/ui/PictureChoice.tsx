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
  /**
   * "picture": a drawing over a caption. "compact": one short number. "text": a few words that may
   * wrap, centred, where the chosen tile's thicker border comes out of its padding so the words stay put.
   */
  size?: "picture" | "compact" | "text";
}

type Size = NonNullable<Props<string>["size"]>;
const TILE: Record<Size, string> = {
  picture: "min-h-32 justify-end px-1 pt-2 pb-2 short-xl:min-h-26",
  compact: "min-h-14 justify-end px-1 py-2",
  text: "min-h-14 justify-center",
};
const CAPTION: Record<Size, string> = {
  picture: "text-[0.95rem] font-extrabold",
  compact: "font-display text-xl",
  text: "font-display text-lg leading-[1.1] sm:max-lg:text-xl xl:text-xl",
};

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
                "paper relative flex cursor-pointer flex-col items-center text-center leading-tight",
                "transition-transform duration-200 ease-(--ease-paper)",
                "has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-ink",
                "has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-70",
                TILE[size],
                checked ? "toner-shadow -translate-x-0.5 -translate-y-0.5 border-[5px]" : "",
                size === "text" ? (checked ? "px-1.5 py-1" : "px-2 py-1.5") : "",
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
              <span className={CAPTION[size]}>
                {o.label}
              </span>
              {o.hint ? <span className="text-xs font-bold">{o.hint}</span> : null}
              {checked ? (
                <span
                  aria-hidden="true"
                  className={`bg-ink text-flyer absolute grid place-items-center rounded-full ${size === "text" ? "-top-4 -right-4 size-7" : "-top-3 -right-3 size-8"}`}
                >
                  <TickIcon className={size === "text" ? "size-4" : "size-5"} />
                </span>
              ) : null}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
