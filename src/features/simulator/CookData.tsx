"use client";

import { useId, useRef } from "react";
import { cookText } from "@/content/cooks";
import { formatDuration, formatTemp } from "@/lib/sim/format";
import type { CookResult } from "@/lib/sim/types";

/** One-sentence summary of the curve, for everyone (and the screen-reader equivalent of the chart). */
export function cookSummary(result: CookResult): string {
  const start = result.samples[0]?.coreF ?? 38;
  const stall =
    result.stallMinutes > 0 ? ` It stalled for ${formatDuration(result.stallMinutes)} around 150–170°F.` : "";
  return `Simplified model: internal temperature rose from ${formatTemp(start)} to ${formatTemp(result.pulledAtF)} in ${formatDuration(result.totalMinutes)}.${stall}`;
}

/**
 * The chart's numbers as a real table (WCAG 1.1.1, 1.3.1), in a drawer: a native modal <dialog>, so the
 * page behind is inert, Escape closes it and focus returns to the button. It slides in from the right
 * on a wide screen and up from the bottom on a phone.
 */
export function CookData({ result }: { result: CookResult }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const t = cookText.data;
  const every = result.totalMinutes > 180 ? 30 : result.totalMinutes > 60 ? 10 : 5;
  const rows = result.samples.filter((s, i, all) => s.minute % every === 0 || i === all.length - 1);
  // Each event goes on the row nearest to it in time, once (two rows used to claim the same event,
  // and the last row never said "Pulled").
  const eventsByRow = new Map<number, string[]>();
  for (const e of result.events) {
    const row = rows.reduce((best, s) => (Math.abs(s.minute - e.minute) < Math.abs(best.minute - e.minute) ? s : best), rows[0]!);
    eventsByRow.set(row.minute, [...(eventsByRow.get(row.minute) ?? []), t.events[e.kind]]);
  }
  return (
    <div className="text-sm">
      <p className="font-bold">{cookSummary(result)}</p>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="mt-1 min-h-6 font-extrabold underline underline-offset-4"
      >
        {t.show}
      </button>
      {/* A click on the dimmed page behind (the dialog element itself, outside its panel) closes it;
          keyboard users have Escape and the Close button. */}
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="drawer text-ink bg-transparent text-base"
      >
        <div className="bg-paper border-ink flex h-full flex-col border-[3px]">
          <div className="border-ink flex items-center justify-between gap-4 border-b-[3px] py-2 pr-2 pl-4">
            <h2 id={titleId} className="font-display text-2xl uppercase">
              {t.title}
            </h2>
            <button type="button" onClick={() => dialog.current?.close()} className="bg-ink text-flyer font-display min-h-11 px-4 text-lg uppercase">
              {t.close}
            </button>
          </div>
          <p className="border-ink border-b-2 px-4 py-2 text-sm font-bold">{cookSummary(result)}</p>
          {/* Scrolls, so it takes focus and has a name (keyboard users can scroll it). */}
          <div
            role="region"
            aria-label={t.region}
            // A scrollable region must be focusable so keyboard users can scroll it (axe scrollable-region-focusable).
            // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
            tabIndex={0}
            className="min-h-0 flex-1 overflow-auto"
          >
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">{t.caption}</caption>
              <thead className="sticky top-0">
                <tr className="bg-ink text-paper">
                  <th scope="col" className="px-4 py-1.5">{t.columns.time}</th>
                  <th scope="col" className="px-3 py-1.5">{t.columns.pit}</th>
                  <th scope="col" className="px-3 py-1.5">{t.columns.internal}</th>
                  <th scope="col" className="px-3 py-1.5">{t.columns.event}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((s) => {
                  const event = eventsByRow.get(s.minute)?.join(", ");
                  return (
                    <tr key={s.minute} className={`border-ink/30 border-t ${event ? "bg-flyer font-extrabold" : ""}`}>
                      <td className="px-4 py-1.5 whitespace-nowrap">{formatDuration(s.minute)}</td>
                      <td className="px-3 py-1.5">{formatTemp(s.pitF)}</td>
                      <td className="px-3 py-1.5">{formatTemp(s.coreF)}</td>
                      <td className="px-3 py-1.5">{event ?? ""}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </dialog>
    </div>
  );
}
