"use client";

import { useId, useRef } from "react";
import { TickIcon } from "@/components/ui/Icons";
import { TERMS, TERM_GROUPS, basicsText, type TermId } from "@/content/basics";
import { tabForKey } from "./basics-logic";
import { MiniCurve } from "./MiniCurve";

interface Props {
  open: TermId;
  /** Terms opened so far; each gets a tick and "(read)" in its name. */
  seen: readonly TermId[];
  onOpen: (id: TermId) => void;
  /** The card under the tabs, so the step can tell when it has been on screen. */
  cardRef: React.Ref<HTMLDivElement>;
}

/**
 * The four words as tabs over one paper card, in two pairs (two temperatures, two surprises). One card
 * instead of four accordions: the reading stays in one place, and the ticks show how little is left.
 * Tabs pattern: arrow keys move and open, Tab goes from the open tab to its card.
 */
export function TermTabs({ open, seen, onOpen, cardRef }: Props) {
  const id = useId();
  const tabs = useRef<Partial<Record<TermId, HTMLButtonElement | null>>>({});
  const openIndex = TERMS.findIndex((t) => t.id === open);
  const term = TERMS[openIndex]!;

  function onKeyDown(e: React.KeyboardEvent, index: number) {
    const to = tabForKey(e.key, index, TERMS.length);
    if (to === null) return;
    e.preventDefault();
    const next = TERMS[to]!;
    onOpen(next.id);
    tabs.current[next.id]?.focus();
  }

  return (
    <section aria-labelledby={`${id}-title`} className="flex flex-col gap-3 short-xl:gap-2">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h2 id={`${id}-title`} className="bg-ink text-flyer font-display px-3 py-1 text-xl tracking-wider uppercase">
          {basicsText.wordsHeading}
        </h2>
        <p className="font-extrabold">
          {/* Just the count: a longer line here wrapped on the fourth word and pushed the page down. What
              is left to do is Pip's line. */}
          {basicsText.read(seen.length, TERMS.length)}
        </p>
      </div>
      <div>
        <div role="tablist" aria-labelledby={`${id}-title`} className="grid grid-cols-2 grid-rows-[auto_auto] gap-x-3">
          {TERM_GROUPS.map((g) => (
            <div key={g.id} className="row-span-2 grid min-w-0 grid-rows-subgrid">
              <span aria-hidden="true" className="self-end pb-1 text-xs font-extrabold uppercase">
                {g.label}
              </span>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {TERMS.map((t, index) => {
                  if (t.group !== g.id) return null;
                  const selected = t.id === open;
                  const read = seen.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      ref={(el) => {
                        tabs.current[t.id] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`${id}-tab-${t.id}`}
                      aria-selected={selected}
                      aria-controls={`${id}-panel`}
                      aria-label={read ? `${t.term} (${basicsText.readMark})` : t.term}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => onOpen(t.id)}
                      // Reaching the open word by keyboard counts as opening it, like a tap does.
                      onFocus={selected ? () => onOpen(t.id) : undefined}
                      onKeyDown={(e) => onKeyDown(e, index)}
                      className={[
                        "border-ink relative flex min-h-13 min-w-0 items-center border-[3px] px-2.5 pt-3 pb-1 text-left",
                        "font-display text-xl leading-none uppercase focus-visible:z-10",
                        selected ? "bg-ink text-flyer" : "bg-paper text-ink",
                      ].join(" ")}
                    >
                      {t.tab}
                      {/* A read word keeps a tick in its corner (above the label: beside it there is no room at 1280px). */}
                      {read ? <TickIcon className="absolute top-1 right-1.5 size-3.5" /> : null}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div
          ref={cardRef}
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-heading`}
          tabIndex={0}
          className="paper toner-shadow -mt-[3px] flex flex-col gap-2 px-4 pt-3 pb-3"
        >
          <h3 id={`${id}-heading`} className="font-display text-2xl uppercase">
            {term.term}
          </h3>
          {/* Stacked in a narrow column; side by side where the card is wide (tablets). */}
          <div className="flex flex-col gap-2 sm:max-lg:flex-row sm:max-lg:items-end sm:max-lg:gap-8">
            {/* All four texts share one grid cell and only the open one shows, so the card is always as
                tall as the longest. Otherwise it grew a line between words, and the grill and the step
                row jumped with it. */}
            <div className="grid sm:max-lg:flex-1 sm:max-lg:self-start">
              {TERMS.map((t) => (
                <p key={t.id} aria-hidden={t.id === term.id ? undefined : true} className={`col-start-1 row-start-1 text-lg leading-snug ${t.id === term.id ? "" : "invisible"}`}>
                  {t.body}
                </p>
              ))}
            </div>
            {/* Smaller on a short laptop screen, where the longest card would push the step row off the bottom. */}
            <div className="w-full max-w-[16rem] pt-1 sm:max-lg:w-[16rem] sm:max-lg:shrink-0 short-xl:max-w-[9rem] short-xl:pt-0">
              <MiniCurve kind={term.id} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
