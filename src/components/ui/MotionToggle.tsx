"use client";

import { useMotionPause } from "./MotionProvider";
import { PauseGlyph, PlayGlyph } from "./ToggleChip";

/**
 * The pause switch for the looping chimney smoke (WCAG 2.2.2), styled like a background video's own control:
 * a round ink button in the bottom-right corner of the grill picture, so it reads as "controls for this
 * picture" and appears only where something loops. Named "Pause smoke"; state in aria-pressed (the glyph
 * shows the action: pause while playing, play while paused). Positioned by the caller (PelletGrill).
 */
export function MotionToggle({ className = "" }: { className?: string }) {
  const { paused, setPaused } = useMotionPause();
  return (
    <button
      type="button"
      aria-pressed={paused}
      aria-label="Pause smoke"
      onClick={() => setPaused(!paused)}
      className={[
        "bg-ink text-paper border-paper grid size-10 place-items-center rounded-full border-[3px] shadow-[0_2px_0_var(--color-ink)]",
        "transition-transform duration-150 ease-(--ease-paper) active:translate-y-px",
        className,
      ].join(" ")}
    >
      <span aria-hidden="true" className="grid size-4 place-items-center [&>svg]:size-4">
        {paused ? <PlayGlyph /> : <PauseGlyph />}
      </span>
    </button>
  );
}
