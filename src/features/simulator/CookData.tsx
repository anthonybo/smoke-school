"use client";

import { useId, useState } from "react";
import { formatDuration, formatTemp } from "@/lib/sim/format";
import type { CookResult } from "@/lib/sim/types";

const EVENT_TEXT = {
  "pit-change": "Grill turned up",
  "stall-start": "Stall starts",
  "stall-end": "Stall ends",
  wrap: "Wrapped",
  unwrap: "Unwrapped",
  pull: "Pulled",
} as const;

/** One-sentence summary of the curve, for everyone (and the screen-reader equivalent of the chart). */
export function cookSummary(result: CookResult): string {
  const start = result.samples[0]?.coreF ?? 38;
  const stall =
    result.stallMinutes > 0 ? ` It stalled for ${formatDuration(result.stallMinutes)} around 150–170°F.` : "";
  return `Simplified model: internal temperature rose from ${formatTemp(start)} to ${formatTemp(result.pulledAtF)} in ${formatDuration(result.totalMinutes)}.${stall}`;
}

/** The chart's numbers as a real table, behind a disclosure button (WCAG 1.1.1, 1.3.1). */
export function CookData({ result }: { result: CookResult }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const every = result.totalMinutes > 180 ? 30 : result.totalMinutes > 60 ? 10 : 5;
  const rows = result.samples.filter((s, i, all) => s.minute % every === 0 || i === all.length - 1);
  return (
    <div className="text-sm">
      <p className="font-bold">{cookSummary(result)}</p>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="mt-1 min-h-6 font-extrabold underline underline-offset-4"
      >
        {open ? "Hide the numbers" : "Show the numbers"}
      </button>
      {/* Scrolls on small screens, so it takes focus and has a name (keyboard users can scroll it). */}
      <div
        id={id}
        hidden={!open}
        role="region"
        aria-label="Cook data table"
        // A scrollable region must be focusable so keyboard users can scroll it (axe scrollable-region-focusable).
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className="paper mt-2 max-h-72 overflow-auto"
      >
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Pit and internal temperature during the cook</caption>
          <thead>
            <tr className="bg-ink text-paper">
              <th scope="col" className="px-3 py-1">Time</th>
              <th scope="col" className="px-3 py-1">Pit</th>
              <th scope="col" className="px-3 py-1">Internal</th>
              <th scope="col" className="px-3 py-1">What happened</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => {
              const event = result.events.find((e) => Math.abs(e.minute - s.minute) < every / 2 && e.kind !== "pit-change") ??
                result.events.find((e) => e.kind === "pit-change" && Math.abs(e.minute - s.minute) < every / 2);
              return (
                <tr key={s.minute} className="border-ink/30 border-t">
                  <td className="px-3 py-1">{formatDuration(s.minute)}</td>
                  <td className="px-3 py-1">{formatTemp(s.pitF)}</td>
                  <td className="px-3 py-1">{formatTemp(s.coreF)}</td>
                  <td className="px-3 py-1">{event ? EVENT_TEXT[event.kind] : ""}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
