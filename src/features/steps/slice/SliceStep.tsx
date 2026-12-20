"use client";

import { useState } from "react";
import { PictureChoice } from "@/components/ui/PictureChoice";
import { sliceText, type DirectionId, type SplitId } from "@/content/slice";
import type { StepId } from "@/content/steps";
import { GuideBubble } from "@/features/simulator/GuideBubble";
import { useTutorial } from "@/features/tutorial/tutorial-context";
import { TriTipGrain } from "./TriTipGrain";

type Verdict = { ok: boolean; text: string } | null;

export function SliceStep({ stepId }: { stepId: StepId }) {
  const { complete, announce } = useTutorial();
  const [split, setSplit] = useState<SplitId | null>(null);
  const [dir, setDir] = useState<DirectionId | null>(null);
  const [verdict, setVerdict] = useState<Verdict>(null);

  function check() {
    let v: Verdict;
    if (!split || !dir) v = { ok: false, text: sliceText.needBoth };
    else if (split !== "b") v = { ok: false, text: sliceText.wrongSplit };
    else if (dir !== "across") v = { ok: false, text: sliceText.wrongDir };
    else v = { ok: true, text: sliceText.right };
    setVerdict(v);
    announce(v.text);
    if (v.ok) complete(stepId);
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(20rem,1fr)]">
      <div className="paper self-start p-3 sm:p-5">
        <TriTipGrain split={split} sliced={verdict?.ok ? "across" : null} label={sliceText.label} />
      </div>
      <div className="flex flex-col gap-5">
        <GuideBubble text={verdict ? verdict.text : sliceText.pip} />
        <PictureChoice<SplitId>
          legend={sliceText.splitLegend}
          size="compact"
          value={split}
          onChange={(v) => {
            setSplit(v);
            setVerdict(null);
          }}
          options={[
            { value: "a", label: "Line A" },
            { value: "b", label: "Line B" },
            { value: "c", label: "Line C" },
          ]}
        />
        <PictureChoice<DirectionId>
          legend={sliceText.dirLegend}
          value={dir}
          onChange={(v) => {
            setDir(v);
            setVerdict(null);
          }}
          options={[
            { value: "across", label: "Across the grain", picture: <KnifePicture across /> },
            { value: "with", label: "With the grain", picture: <KnifePicture across={false} /> },
          ]}
        />
        <button
          type="button"
          onClick={check}
          className="bg-ink text-flyer font-display min-h-16 w-full text-3xl uppercase shadow-[7px_7px_0_var(--color-paper)]"
        >
          {sliceText.check}
        </button>
        {verdict ? (
          <p className="paper px-4 py-2 font-extrabold">
            <span className="font-display mr-2 uppercase">{verdict.ok ? "Right" : "Not yet"}</span>
            {verdict.text}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function KnifePicture({ across }: { across: boolean }) {
  return (
    <svg viewBox="0 0 104 60" className="h-auto w-full">
      <rect x="8" y="10" width="88" height="40" rx="8" fill="#FF8A3D" stroke="#151515" strokeWidth="3" />
      <path d="M16 22 H88M16 30 H88M16 38 H88" stroke="#151515" strokeWidth="2" opacity=".6" />
      <path d={across ? "M30 4 V56M52 4 V56M74 4 V56" : "M12 18 H92M12 42 H92"} stroke="#151515" strokeWidth="4" strokeDasharray="6 4" />
    </svg>
  );
}
