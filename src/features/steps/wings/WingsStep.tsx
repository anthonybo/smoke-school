"use client";

import { useState } from "react";
import { PelletGrill } from "@/components/illustrations/PelletGrill";
import { WingsOnGrate } from "@/components/illustrations/meats";
import { PictureChoice } from "@/components/ui/PictureChoice";
import { wingsText } from "@/content/cooks";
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
import { evaluateWings, isCrisp, type Feedback } from "@/lib/sim/evaluate";
import { HOT_PIT_F, hotMinutesUpTo, simulateCook } from "@/lib/sim/model";
import { WINGS_HOT_F, WINGS_LOW_F, WINGS_PULL_F, type WingPlanId, wingsPlan } from "@/lib/sim/plans";
import type { CookResult } from "@/lib/sim/types";

const cut = CUTS.wings;

export function WingsStep({ stepId }: { stepId: StepId }) {
  const { complete, announce, guideHidden } = useTutorial();
  const [plan, setPlan] = useState<WingPlanId>("low");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [ghost, setGhost] = useState<CookResult | null>(null);
  const { result, index, sample, status, play, clear } = useCookPlayback((r, offScreen) => {
    const fb = evaluateWings(cut, r);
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
    if (result) setGhost(result);
    setFeedback(null);
    announce("Cook started.");
    play(simulateCook(cut, wingsPlan(plan)));
  }

  // Skin renders once the pit has been hot for a while (same rule the feedback uses).
  const crisp = status !== "idle" && result !== null && isCrisp(hotMinutesUpTo(result, index));
  const pitNow = sample?.pitF ?? WINGS_LOW_F;
  const bubble =
    status === "done" && feedback
      ? feedback.pip
      : status === "running"
        ? pitNow >= WINGS_HOT_F
          ? wingsText.hot
          : pitNow >= HOT_PIT_F
            ? wingsText.heatingUp
            : wingsText.climbing
        : wingsText.intro;

  return (
    <CookStage
      status={status}
      onStart={start}
      grill={
        <PelletGrill
          label={status === "idle" ? wingsText.idleLabel : wingsText.grillLabel}
          meat={status === "idle" ? null : <WingsOnGrate crisp={crisp} />}
          pitF={status === "idle" ? WINGS_LOW_F : pitNow}
          pipF={sample?.coreF ?? cut.startTempF}
          pipFace={!guideHidden}
          pipMood={status === "done" ? (feedback?.tone === "good" ? "happy" : "worried") : "neutral"}
          smoking={status === "running"}
        />
      }
      insideF={status === "idle" ? null : (sample?.coreF ?? null)}
      controller={<PitController value={status === "idle" ? WINGS_LOW_F : pitNow} options={[]} />}
      bubble={<GuideBubble text={bubble} />}
      decision={
        <PictureChoice<WingPlanId>
          legend="Heat plan"
          value={plan}
          onChange={(v) => {
            setPlan(v);
            rearm();
          }}
          disabled={status === "running"}
          options={[
            { value: "low", label: "Low the whole way", hint: `${WINGS_LOW_F}°F`, picture: <PlanPicture hot={false} /> },
            { value: "low-then-hot", label: "Low, then hot", hint: `${WINGS_LOW_F} → ${WINGS_HOT_F}°F`, picture: <PlanPicture hot /> },
          ]}
        />
      }
      timeline={
        <CookTimeline
          result={result}
          index={index}
          ghost={ghost}
          forecast={simulateCook(cut, wingsPlan(plan))}
          axisMinutes={90}
          maxTempF={200}
          marks={[
            { tempF: WINGS_PULL_F, label: `Done ${WINGS_PULL_F}°F` },
            { tempF: cut.targets.safeF, label: `Safe ${cut.targets.safeF}°F` },
          ]}
        />
      }
      data={
        status === "done" && result ? (
          <CookData result={result} />
        ) : (
          <p className="text-sm font-bold">{ghost ? wingsText.chartRepeat : wingsText.chartIdle}</p>
        )
      }
      feedback={status === "done" && feedback ? <CookFeedback feedback={feedback} step={stepId} /> : null}
    />
  );
}

function PlanPicture({ hot }: { hot: boolean }) {
  return (
    <svg viewBox="0 0 104 60" className="h-auto w-full">
      <path d="M8 52 H96" stroke="#151515" strokeWidth="3" />
      <path d={hot ? "M10 40 H48 V12 H94" : "M10 40 H94"} fill="none" stroke="#151515" strokeWidth="6" strokeLinejoin="round" />
    </svg>
  );
}
