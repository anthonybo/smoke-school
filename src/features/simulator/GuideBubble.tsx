"use client";

import { PipAvatar, type PipMood } from "@/components/illustrations/Pip";
import { EyeGlyph, ToggleChip } from "@/components/ui/ToggleChip";
import { useTutorial } from "@/features/tutorial/tutorial-context";

/**
 * Pip's speech bubble. Not a live region: the steps announce the lines that matter (results, the ribs
 * stall and wrap) through the tutorial's status region. "Hide guide" removes Pip and the bubble styling but keeps the words.
 * `pip` draws him on the bubble and makes him cheer each time `cheer` goes up.
 */
export function GuideBubble({ text, pip }: { text: string; pip?: { mood: PipMood; cheer: number } }) {
  const { guideHidden, setGuideHidden } = useTutorial();
  return (
    <div className={guideHidden ? "py-1" : "paper toner-shadow relative px-5 pt-12 pb-4"}>
      <ToggleChip
        label="Hide guide"
        pressed={guideHidden}
        onToggle={() => setGuideHidden(!guideHidden)}
        icon={{ off: <EyeGlyph />, on: <EyeGlyph closed /> }}
        className={guideHidden ? "mb-2" : "absolute top-2 right-3"}
      />
      {!guideHidden ? (
        <span aria-hidden="true" className="absolute top-12 -left-[34px] hidden border-y-[26px] border-r-[32px] border-l-0 border-y-transparent border-r-ink lg:block" />
      ) : null}
      {/* On steps with no grill on screen, Pip looks over the top of his bubble (in its empty top-left). */}
      {pip && !guideHidden ? <PipAvatar mood={pip.mood} cheer={pip.cheer} className="absolute -top-5 left-3 h-[4.25rem] w-auto" /> : null}
      <p className="text-xl leading-snug font-extrabold">
        {guideHidden ? null : <span className="sr-only">Pip says: </span>}
        {text}
      </p>
    </div>
  );
}
