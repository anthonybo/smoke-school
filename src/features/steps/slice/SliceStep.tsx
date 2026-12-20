"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowIcon, TickIcon } from "@/components/ui/Icons";
import { PictureChoice } from "@/components/ui/PictureChoice";
import { RIGHT_DIRECTION, RIGHT_SPLIT, sliceText, type DirectionId, type SplitId } from "@/content/slice";
import { STEPS, stepIndex, type StepId } from "@/content/steps";
import { GuideBubble } from "@/features/simulator/GuideBubble";
import { useTutorial } from "@/features/tutorial/tutorial-context";
import { TriTipGrain } from "./TriTipGrain";

const SPLIT_IDS: SplitId[] = ["a", "b", "c"];
const DIRECTION_IDS: DirectionId[] = ["across", "with"];

/**
 * Two questions, each answered the moment an option is picked: where the grain turns, then which way
 * to slice. The drawing shows the cut and what it does to the fibres. A wrong pick explains itself and
 * stays open to another try; there is no separate button to press. When both are right the step says so.
 */
export function SliceStep({ stepId }: { stepId: StepId }) {
  const { complete, announce } = useTutorial();
  const [split, setSplit] = useState<SplitId | null>(null);
  const [dir, setDir] = useState<DirectionId | null>(null);
  /** Goes up on each right answer: Pip cheers. `lastRight` keeps him smiling until a wrong one. */
  const [cheer, setCheer] = useState(0);
  const [lastRight, setLastRight] = useState(false);
  const splitRight = split === RIGHT_SPLIT;
  const done = splitRight && dir === RIGHT_DIRECTION;
  const next = STEPS[stepIndex(stepId) + 1];

  function pickSplit(value: SplitId) {
    setSplit(value);
    // The slicing answer belonged to the old cut.
    if (value !== RIGHT_SPLIT) setDir(null);
    setLastRight(value === RIGHT_SPLIT);
    if (value === RIGHT_SPLIT) setCheer((c) => c + 1);
    announce(`${value === RIGHT_SPLIT ? sliceText.tag.right : sliceText.tag.wrong}. ${sliceText.split[value]}`);
  }

  function pickDir(value: DirectionId) {
    setDir(value);
    const right = value === RIGHT_DIRECTION;
    setLastRight(right);
    if (right) setCheer((c) => c + 1);
    announce(`${right ? sliceText.tag.right : sliceText.tag.wrong}. ${sliceText.dir[value]}${right ? ` ${sliceText.done}.` : ""}`);
    if (right) complete(stepId);
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(20rem,1fr)]">
      <div className="paper self-start p-3 sm:p-5">
        <TriTipGrain split={split} cut={splitRight ? dir : null} label={sliceText.label(split, splitRight ? dir : null)} />
      </div>
      <div className="flex min-w-0 flex-col gap-5 lg:row-span-2 short-xl:gap-3">
        <GuideBubble text={done ? sliceText.pipDone : splitRight ? sliceText.pipSplit : sliceText.pip} pip={{ mood: lastRight ? "happy" : "neutral", cheer }} />
        <div>
          <PictureChoice<SplitId>
            legend={sliceText.splitLegend}
            size="compact"
            value={split}
            onChange={pickSplit}
            options={SPLIT_IDS.map((id) => ({ value: id, label: sliceText.splits[id] }))}
          />
          {split ? <Answer right={splitRight} text={sliceText.split[split]} /> : null}
        </div>
        <div>
          <PictureChoice<DirectionId>
            legend={sliceText.dirLegend}
            size="text"
            value={dir}
            onChange={pickDir}
            disabled={!splitRight}
            options={DIRECTION_IDS.map((id) => ({ value: id, label: sliceText.dirs[id], hint: sliceText.dirHints[id] }))}
          />
          {!splitRight ? <p className="mt-2 text-sm font-extrabold">{sliceText.dirLocked}</p> : null}
          {splitRight && dir ? <Answer right={dir === RIGHT_DIRECTION} text={sliceText.dir[dir]} /> : null}
        </div>
      </div>
      {/* Says plainly that the step is finished, with the way on. Last in the page, so on a phone it
          follows the questions; from lg it sits under the drawing, where there is room. */}
      {done ? (
        <section aria-label={sliceText.done} className="paper toner-shadow flex flex-wrap items-center gap-x-5 gap-y-3 p-4 lg:col-start-1 lg:row-start-2 lg:self-start">
          <p className="flex min-w-0 flex-1 basis-64 items-center gap-3">
            <span aria-hidden="true" className="bg-ink text-flyer grid size-10 shrink-0 place-items-center rounded-full">
              <TickIcon className="size-6" />
            </span>
            <span>
              <span className="font-display block text-2xl leading-none uppercase">{sliceText.done}</span>
              <span className="font-bold">{sliceText.doneLine}</span>
            </span>
          </p>
          {next ? (
            <Link
              href={`/learn/${next.id}`}
              prefetch
              className="bg-ink text-flyer font-display border-ink ml-auto flex min-h-12 items-center gap-2 border-4 px-4 py-2 text-xl uppercase"
            >
              {sliceText.onTo(next.short)}
              <ArrowIcon dir="right" />
            </Link>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}

/** One answer's explanation, right under the question it belongs to. The tag is a word, never colour alone. */
function Answer({ right, text }: { right: boolean; text: string }) {
  return (
    <p className={`border-ink mt-2.5 border-[3px] px-3 py-1.5 leading-snug font-bold ${right ? "bg-flyer" : "bg-paper"}`}>
      <span className="bg-ink text-flyer font-display mr-2 px-2 py-0.5 text-sm tracking-wide uppercase">{right ? sliceText.tag.right : sliceText.tag.wrong}</span>
      {text}
    </p>
  );
}
