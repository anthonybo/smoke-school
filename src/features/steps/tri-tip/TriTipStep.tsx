"use client";

import { useState } from "react";
import { PelletGrill } from "@/components/illustrations/PelletGrill";
import { TriTipOnGrate } from "@/components/illustrations/meats";
import { PictureChoice } from "@/components/ui/PictureChoice";
import { triTipText } from "@/content/cooks";
import type { StepId } from "@/content/steps";
import { CookData } from "@/features/simulator/CookData";
import { CookFeedback } from "@/features/simulator/CookFeedback";
import { CookStage } from "@/features/simulator/CookStage";
import { CookTimeline } from "@/features/simulator/CookTimeline";
import { GuideBubble } from "@/features/simulator/GuideBubble";
import { PitController } from "@/features/simulator/PitController";
import { useCookPlayback } from "@/features/simulator/use-cook-playback";
import { useTutorial } from "@/features/tutorial/tutorial-context";
import { CUTS } from "@/lib/sim/cuts";
import { evaluateTriTip, type Feedback } from "@/lib/sim/evaluate";
import { simulateCook } from "@/lib/sim/model";
import { TRI_TIP_METHOD_PULL_F, TRI_TIP_PIT_F, TRI_TIP_PULL_OPTIONS, TRI_TIP_SEAR_PIT_F, triTipPlan } from "@/lib/sim/plans";
import type { CookResult } from "@/lib/sim/types";

const cut = CUTS["tri-tip"];
type PullOption = `${(typeof TRI_TIP_PULL_OPTIONS)[number]}`;

export function TriTipStep({ stepId }: { stepId: StepId }) {
  const { complete, announce, guideHidden } = useTutorial();
  const [pull, setPull] = useState<PullOption | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [ghost, setGhost] = useState<CookResult | null>(null);
  const [nudge, setNudge] = useState<string | null>(null);
  const { result, index, sample, status, play, clear } = useCookPlayback((r, offScreen) => {
    const fb = evaluateTriTip(cut, r);
    setFeedback(fb);
    complete(stepId);
    if (!offScreen) announce(`Cook finished: ${fb.verdict}. ${fb.what}`);
  });

  // A new decision after a finished cook: back to "ready", keeping the old run as the dotted "Last cook" line.
  function rearm() {
    if (status !== "done" || !result) return;
    setGhost(result);
    setFeedback(null);
    clear();
  }

  function start() {
    if (!pull) {
      setNudge(triTipText.needPull);
      announce(triTipText.needPull);
      return;
    }
    setNudge(null);
    if (result) setGhost(result);
    setFeedback(null);
    announce("Cook started.");
    play(simulateCook(cut, triTipPlan(Number(pull))));
  }

  const done = status === "done" && result;
  const bubble =
    nudge ?? (done && feedback ? feedback.pip : status === "running" ? triTipText.climbing : triTipText.intro);

  return (
    <CookStage
      status={status}
      onStart={start}
      grill={
        <PelletGrill
          label={status === "idle" ? triTipText.idleLabel : triTipText.grillLabel}
          meat={status === "idle" ? null : <TriTipOnGrate seared={Boolean(done)} />}
          pitF={done ? TRI_TIP_SEAR_PIT_F : (sample?.pitF ?? TRI_TIP_PIT_F)}
          pipF={done ? result.finalCoreF : (sample?.coreF ?? cut.startTempF)}
          pipFace={!guideHidden}
          pipMood={done ? (feedback?.tone === "good" ? "happy" : "worried") : "neutral"}
          smoking={status === "running"}
        />
      }
      insideF={status === "idle" ? null : done ? result.finalCoreF : (sample?.coreF ?? null)}
      controller={<PitController value={done ? TRI_TIP_SEAR_PIT_F : TRI_TIP_PIT_F} options={[TRI_TIP_PIT_F]} />}
      bubble={<GuideBubble text={bubble} />}
      decision={
        <div className="flex flex-col gap-3">
          <p className="paper px-3 py-1 text-sm font-extrabold">{triTipText.target}</p>
          <PictureChoice<PullOption>
            legend="Pull it at"
            size="compact"
            value={pull}
            onChange={(v) => {
              setPull(v);
              rearm();
              setNudge(null);
            }}
            disabled={status === "running"}
            options={TRI_TIP_PULL_OPTIONS.map((t) => ({ value: `${t}` as PullOption, label: `${t}°F` }))}
          />
        </div>
      }
      timeline={
        <CookTimeline
          result={result}
          index={index}
          ghost={ghost}
          forecast={simulateCook(cut, triTipPlan(pull ? Number(pull) : TRI_TIP_METHOD_PULL_F))}
          axisMinutes={120}
          maxTempF={170}
          marks={[
            { tempF: 145, label: "USDA 145°F" },
            { tempF: 132, label: "Medium-rare ~132°F", short: "Target 132°F" },
          ]}
          carryover={{
            show: Boolean(done),
            label: done ? `Sear + rest: ${Math.round(result.finalCoreF)}°F` : "",
          }}
        />
      }
      data={
        done ? (
          <>
            <p className="text-sm font-bold">
              {triTipText.chartDone} {triTipText.sear} {triTipText.usda}
            </p>
            <CookData result={result} />
          </>
        ) : (
          <p className="text-sm font-bold">
            {triTipText.sear} {triTipText.usda}
          </p>
        )
      }
      feedback={done && feedback ? <CookFeedback feedback={feedback} step={stepId} /> : null}
    />
  );
}
