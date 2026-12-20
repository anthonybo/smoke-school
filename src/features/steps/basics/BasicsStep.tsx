"use client";

import { useEffect, useId, useRef, useState } from "react";
import { PelletGrill, type GrillHighlight } from "@/components/illustrations/PelletGrill";
import { RibsOnGrate } from "@/components/illustrations/meats";
import { PictureChoice } from "@/components/ui/PictureChoice";
import { BASICS_GRILL, OPENING_OPTIONS, TERMS, basicsText, type TermId } from "@/content/basics";
import type { StepId } from "@/content/steps";
import { GuideBubble } from "@/features/simulator/GuideBubble";
import { useTutorial } from "@/features/tutorial/tutorial-context";
import type { OpeningGuess } from "@/lib/progress/types";
import { basicsDone, markSeen } from "./basics-logic";
import { TermTabs } from "./TermTabs";

const HIGHLIGHT: Record<TermId, GrillHighlight> = { pit: "controller", internal: "pip", stall: null, carryover: null };
const ALL_TERMS = TERMS.map((t) => t.id);
const FIRST_TERM = ALL_TERMS[0]!;

/**
 * Step 1: one guess before any teaching (the last step answers it with the learner's own cooks), then
 * the four words the cooks use. Reading order is the DOM order at every width: guess, grill, words.
 * From lg the guess sits in the empty corner beside the title, with the words under it.
 */
export function BasicsStep({ stepId }: { stepId: StepId }) {
  const { complete, completed, announce, guideHidden, notes, note } = useTutorial();
  // The first word is already open: one fewer thing to tap, and it shows what the other three will do.
  // It counts as read only once its card has been on screen (on a phone the card starts below the fold).
  const [open, setOpen] = useState<TermId>(FIRST_TERM);
  const [seen, setSeen] = useState<TermId[]>([]);
  const cardRef = useRef<HTMLDivElement>(null);
  // The grill only points once the learner opens a word; before that the guess is the one thing asking for attention.
  const [pointing, setPointing] = useState(false);
  const guessHeading = useId();
  const finished = useRef(false);
  /** Goes up when the step is finished in this visit, so Pip cheers then and not on a return visit. */
  const [cheer, setCheer] = useState(0);

  const opening = notes.opening;
  const done = completed.includes(stepId);
  const shownSeen = done ? ALL_TERMS : seen;

  function finishIfDone(guess: OpeningGuess | undefined, nowSeen: TermId[], otherwise?: string) {
    if (basicsDone(guess, nowSeen, ALL_TERMS) && !finished.current && !done) {
      finished.current = true;
      setCheer((c) => c + 1);
      complete(stepId);
      announce(otherwise ? `${otherwise} ${basicsText.allDone}` : basicsText.allDone);
    } else if (otherwise) {
      announce(otherwise);
    }
  }

  // The observer below is set up once; it reads the current state through this.
  const latest = useRef({ open, seen, opening, finishIfDone });
  useEffect(() => {
    latest.current = { open, seen, opening, finishIfDone };
  });
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const onScreen = () => {
      const now = latest.current;
      const nowSeen = markSeen(now.seen, now.open);
      if (nowSeen.length !== now.seen.length) setSeen(nowSeen);
      now.finishIfDone(now.opening, nowSeen);
    };
    if (!("IntersectionObserver" in window)) {
      onScreen();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        onScreen();
      },
      { threshold: 0.5 },
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  function guess(value: OpeningGuess) {
    note({ opening: value });
    finishIfDone(value, seen, basicsText.pipAfterGuess);
  }

  function openTerm(id: TermId) {
    setOpen(id);
    setPointing(true);
    const nowSeen = markSeen(seen, id);
    if (nowSeen.length !== seen.length) setSeen(nowSeen);
    finishIfDone(opening, nowSeen);
  }

  // Pip says what is left: nothing yet, the guess (all four words read without one), or that it's time to cook.
  const allRead = shownSeen.length === ALL_TERMS.length;
  const pipLine = !opening ? (allRead ? basicsText.guessLeft : basicsText.pipBeforeGuess) : allRead ? basicsText.allDone : basicsText.pipAfterGuess;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(20rem,1fr)] lg:grid-rows-[auto_1fr] lg:gap-y-5 short-xl:gap-y-3">
      {/* z-20: this corner overlaps the header's (empty) right end, which would otherwise take the taps. */}
      <section aria-labelledby={guessHeading} className="relative z-20 flex min-w-0 flex-col gap-4 short-xl:gap-2.5 lg:col-start-2 lg:row-start-1 lg:-mt-36 xl:-mt-47">
        <h2 id={guessHeading} className="bg-ink text-flyer font-display self-start px-3 py-1 text-xl tracking-wider uppercase">
          {basicsText.guessHeading}
        </h2>
        {/* Caps, like every other Anton label on the flyer. */}
        <div className="uppercase">
          <PictureChoice<OpeningGuess>
            legend={basicsText.guessLegend}
            size="text"
            options={OPENING_OPTIONS}
            value={opening ?? null}
            onChange={guess}
          />
        </div>
        <GuideBubble text={pipLine} />
      </section>
      <div className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:-mt-16 lg:self-center">
        <PelletGrill
          label={basicsText.grillLabel}
          meat={<RibsOnGrate wrap={null} progress={0.75} />}
          pitF={BASICS_GRILL.pitF}
          pipF={BASICS_GRILL.pipF}
          pipFace={!guideHidden}
          pipMood={cheer > 0 ? "happy" : "neutral"}
          pipCheer={cheer}
          smoking={false}
          highlight={pointing ? HIGHLIGHT[open] : null}
        />
      </div>
      <div className="min-w-0 lg:col-start-2 lg:row-start-2">
        <TermTabs open={open} seen={shownSeen} onOpen={openTerm} cardRef={cardRef} />
      </div>
    </div>
  );
}
