"use client";

import { EyeGlyph, ToggleChip } from "@/components/ui/ToggleChip";
import { useTutorial } from "@/features/tutorial/tutorial-context";

/**
 * Pip's speech bubble. Not a live region: the steps announce the lines that matter (results, the ribs
 * stall and wrap) through the tutorial's status region. "Hide guide" removes Pip and the bubble styling but keeps the words.
 */
export function GuideBubble({ text }: { text: string }) {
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
      <p className="text-xl leading-snug font-extrabold">
        {guideHidden ? null : <span className="sr-only">Pip says: </span>}
        {text}
      </p>
    </div>
  );
}
