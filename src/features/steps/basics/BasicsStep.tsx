"use client";

import { useState } from "react";
import { PelletGrill, type GrillHighlight } from "@/components/illustrations/PelletGrill";
import { RibsOnGrate } from "@/components/illustrations/meats";
import { TickIcon } from "@/components/ui/Icons";
import { TERMS, basicsText, type TermId } from "@/content/basics";
import type { StepId } from "@/content/steps";
import { GuideBubble } from "@/features/simulator/GuideBubble";
import { useTutorial } from "@/features/tutorial/tutorial-context";
import { MiniCurve } from "./MiniCurve";

const HIGHLIGHT: Record<TermId, GrillHighlight> = { pit: "controller", internal: "pip", stall: null, carryover: null };

export function BasicsStep({ stepId }: { stepId: StepId }) {
  const { complete, announce, guideHidden } = useTutorial();
  const [open, setOpen] = useState<TermId | null>(null);
  const [seen, setSeen] = useState<TermId[]>([]);
  const allSeen = seen.length === TERMS.length;

  function toggle(id: TermId) {
    const next = open === id ? null : id;
    setOpen(next);
    if (next && !seen.includes(next)) {
      const nowSeen = [...seen, next];
      setSeen(nowSeen);
      if (nowSeen.length === TERMS.length) {
        complete(stepId);
        announce(basicsText.allDone);
      }
    }
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(20rem,1fr)]">
      <div className="lg:-mt-16">
        <PelletGrill
          label={basicsText.grillLabel}
          meat={<RibsOnGrate wrap={null} progress={0.75} />}
          pitF={250}
          pipF={160}
          pipFace={!guideHidden}
          smoking={false}
          highlight={open ? HIGHLIGHT[open] : null}
        />
      </div>
      <div className="flex flex-col gap-5">
        <GuideBubble text={allSeen ? basicsText.allDone : basicsText.pip} />
        <p className="text-xl font-extrabold">{basicsText.lead}</p>
        <ul className="grid gap-3">
          {TERMS.map((t) => {
            const isOpen = open === t.id;
            const panel = `term-${t.id}`;
            return (
              <li key={t.id} className={`paper ${isOpen ? "toner-shadow" : ""}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panel}
                  onClick={() => toggle(t.id)}
                  className="font-display flex min-h-14 w-full items-center justify-between gap-3 px-4 text-left text-2xl uppercase"
                >
                  {t.term}
                  <span className="flex items-center gap-2 font-sans text-sm font-extrabold normal-case">
                    {seen.includes(t.id) ? (
                      <>
                        <TickIcon /> Read
                      </>
                    ) : (
                      "Tap to read"
                    )}
                  </span>
                </button>
                <div id={panel} hidden={!isOpen} className="border-ink border-t-2 px-4 py-3">
                  <p className="text-lg">{t.body}</p>
                  {t.id === "stall" || t.id === "carryover" ? <MiniCurve kind={t.id} /> : null}
                </div>
              </li>
            );
          })}
        </ul>
        <p className="text-sm font-bold">
          {seen.length} of {TERMS.length} read
        </p>
      </div>
    </div>
  );
}
