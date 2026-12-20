"use client";

import { PlayIcon } from "@/components/ui/Icons";
import { cookText, insideLabel } from "@/content/cooks";
import type { CookStatus } from "./use-cook-playback";

interface Props {
  grill: React.ReactNode;
  controller: React.ReactNode;
  /** Pip's reading, repeated large under the grill on narrower screens, where his LCD is tiny. */
  insideF?: number | null;
  bubble: React.ReactNode;
  decision: React.ReactNode;
  status: CookStatus;
  startLabel?: string;
  /** Something is still needed before the cook can start: the button is drawn as not ready (it still
      answers a press, by pointing at what is missing). */
  notReady?: boolean;
  onStart: () => void;
  timeline: React.ReactNode;
  data: React.ReactNode;
  feedback: React.ReactNode;
}

/**
 * A cook step's layout. Wide: grill on the left two-thirds with the controller over its hopper, Pip's
 * bubble, the decision and Start on the right, the timeline strip across the bottom. Phone: the same
 * order stacked (DOM order = reading order = focus order).
 */
export function CookStage({ grill, controller, insideF, bubble, decision, status, startLabel, notReady, onStart, timeline, data, feedback }: Props) {
  const running = status === "running";
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-5 xl:gap-y-3 lg:grid-cols-[minmax(0,1.75fr)_minmax(20rem,1fr)]">
      {/* On a short laptop screen the grill is smaller and starts lower, so Pip (top-left, on the hopper)
          stands clear of the instruction strip above him instead of behind it. */}
      <div className="relative min-w-0 lg:max-w-[46rem] xl:-mt-36 short-xl:-mt-24 short-xl:max-w-[33.75rem]">
        {grill}
        {controller}
        {/* Decorative repeat of Pip's LCD (the result is announced through the status region). */}
        <p aria-hidden="true" className="bg-paper border-ink mt-2 flex items-baseline justify-between border-[3px] px-4 py-1.5 font-extrabold xl:hidden">
          <span>{insideLabel}</span>
          <span className="font-display text-3xl">{insideF === null || insideF === undefined ? "--" : Math.round(insideF)}°F</span>
        </p>
      </div>
      <div className="flex min-w-0 flex-col gap-6 xl:-mt-28 xl:gap-5 short-xl:gap-3">
        {bubble}
        {decision}
        <button
          type="button"
          // aria-disabled, not disabled: a disabled button drops the user's focus to <body> mid-cook.
          onClick={running ? undefined : onStart}
          aria-disabled={running}
          className={[
            "font-display flex min-h-18 w-full items-center justify-center gap-3 uppercase short-xl:min-h-14",
            "transition-transform duration-150 ease-(--ease-paper) aria-disabled:cursor-wait",
            notReady
              ? // Not ready: an outline on the flyer, smaller words, no lift. It reads as a note, not a go button.
                "border-ink text-ink border-4 border-dashed text-2xl short-xl:text-xl"
              : "bg-ink text-flyer text-4xl short-xl:text-3xl shadow-[7px_7px_0_var(--color-paper)] active:translate-x-1 active:translate-y-1 active:shadow-[3px_3px_0_var(--color-paper)]",
          ].join(" ")}
        >
          {running ? cookText.cooking : (startLabel ?? (status === "done" ? cookText.again : cookText.start))}
          {running || notReady ? null : <PlayIcon />}
        </button>
      </div>
      <div className="flex min-w-0 flex-col gap-3 lg:col-span-2 xl:gap-1.5">
        {timeline}
        {data}
      </div>
      {feedback ? <div className="lg:col-span-2">{feedback}</div> : null}
    </div>
  );
}
