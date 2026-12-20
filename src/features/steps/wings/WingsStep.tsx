"use client";

import { useMemo, useState } from "react";
import { PelletGrill } from "@/components/illustrations/PelletGrill";
import { WingsOnGrate } from "@/components/illustrations/meats";
import { PictureChoice } from "@/components/ui/PictureChoice";
import { wingsGuess, wingsText } from "@/content/cooks";
import type { StepId } from "@/content/steps";
import { CookData } from "@/features/simulator/CookData";
import { CookFeedback } from "@/features/simulator/CookFeedback";
import { CookStage } from "@/features/simulator/CookStage";
import { CookTimeline } from "@/features/simulator/CookTimeline";
import { GuessPanel } from "@/features/simulator/GuessPanel";
import { GuideBubble } from "@/features/simulator/GuideBubble";
import { PitController } from "@/features/simulator/PitController";
import { usePredictedCook } from "@/features/simulator/use-predicted-cook";
import { useTutorial } from "@/features/tutorial/tutorial-context";
import { CUTS } from "@/lib/sim/cuts";
import { evaluateWings, isCrisp } from "@/lib/sim/evaluate";
import { type WingsGuessId, wingsCrispPlans, wingsGuessOptions } from "@/lib/sim/guess";
import { HOT_PIT_F, hotMinutesUpTo, simulateCook } from "@/lib/sim/model";
import { WINGS_HOT_F, WINGS_LOW_F, WINGS_METHOD_PLAN, WINGS_PULL_F, WING_PLAN_IDS, type WingPlanId, wingsPlan } from "@/lib/sim/plans";

const cut = CUTS.wings;

const GUESS_OPTIONS = wingsGuessOptions(cut).map((o) => ({ value: o.value, label: wingsGuess.options[o.value] }));

export function WingsStep({ stepId }: { stepId: StepId }) {
  const { guideHidden, notes, note } = useTutorial();
  const [plan, setPlan] = useState<WingPlanId>("low");
  const forecast = useMemo(() => simulateCook(cut, wingsPlan(plan)), [plan]);
  // Plans cooked once this cook is counted, the most recent last (the final step draws the last one).
  const cooked = [...(notes.wings ?? []).filter((p) => p !== plan), plan];
  const cookedBoth = cooked.length > 1;
  const { planRef, guessRef, ...cook } = usePredictedCook<{ value: WingsGuessId }>({
    stepId,
    cook: forecast,
    question: wingsGuess.legend,
    evaluate: (r) => evaluateWings(cut, r, cookedBoth),
    // Resolved by what they cook: one plan shows one skin; with both cooked the comparison is plain.
    outcome: (g, r) =>
      wingsGuess.outcome(
        g.value,
        { plan, insideF: r.pulledAtF, crisp: isCrisp(r.hotMinutes), hotPitF: WINGS_HOT_F },
        cookedBoth ? wingsCrispPlans(cut) : null,
      ),
    onCooked: () => note({ wings: cooked }),
  });
  const { result, index, sample, status, feedback, ghost } = cook;
  // Both plans side by side on the result card: a plan shows its result once it has been cooked.
  const optionRows = WING_PLAN_IDS.map((id) => ({
    label: wingsText.plans[id],
    result: cooked.includes(id) ? evaluateWings(cut, simulateCook(cut, wingsPlan(id))).short : null,
    current: id === plan,
    pick: id === WINGS_METHOD_PLAN,
  }));

  // Skin renders once the pit has been hot for a while (same rule the feedback uses).
  const crisp = status !== "idle" && result !== null && isCrisp(hotMinutesUpTo(result, index));
  const pitNow = sample?.pitF ?? WINGS_LOW_F;
  const bubble =
    cook.prompt ??
    (status === "done" && feedback
      ? feedback.pip
      : status === "running"
        ? pitNow >= WINGS_HOT_F
          ? wingsText.hot
          : pitNow >= HOT_PIT_F
            ? wingsText.heatingUp
            : wingsText.climbing
        : wingsText.intro);

  return (
    <CookStage
      status={status}
      startLabel={cook.startLabel}
      notReady={cook.notReady}
      onStart={cook.start}
      grill={
        <PelletGrill
          label={status === "idle" ? wingsText.idleLabel : wingsText.grillLabel}
          meat={status === "idle" ? null : <WingsOnGrate crisp={crisp} />}
          pitF={status === "idle" ? WINGS_LOW_F : pitNow}
          pipF={sample?.coreF ?? cut.startTempF}
          pipFace={!guideHidden}
          pipMood={status === "done" ? (feedback?.tone === "good" ? "happy" : "worried") : "neutral"}
          pipCheer={status === "done" && feedback?.tone === "good" ? 1 : 0}
          smoking={status === "running"}
        />
      }
      insideF={status === "idle" ? null : (sample?.coreF ?? null)}
      controller={<PitController value={status === "idle" ? WINGS_LOW_F : pitNow} options={[]} />}
      bubble={<GuideBubble text={bubble} />}
      decision={
        cook.stage === "guess" ? (
          <GuessPanel<WingsGuessId>
            summary={wingsGuess.summary(plan)}
            onChange={cook.change}
            legend={wingsGuess.legend}
            options={GUESS_OPTIONS}
            value={cook.guess?.value ?? null}
            onPick={(value) => cook.pick({ value })}
            locked={status === "running"}
            guessRef={guessRef}
            nudged={cook.nudged}
          />
        ) : (
          <div ref={planRef} className="min-w-0">
            <PictureChoice<WingPlanId>
              legend={wingsText.planLegend}
              value={plan}
              onChange={(v) => {
                setPlan(v);
                cook.decided();
              }}
              disabled={status === "running"}
              options={[
                { value: "low", label: wingsText.plans.low, hint: `${WINGS_LOW_F}°F`, picture: <PlanPicture hot={false} /> },
                { value: "low-then-hot", label: wingsText.plans["low-then-hot"], hint: `${WINGS_LOW_F} → ${WINGS_HOT_F}°F`, picture: <PlanPicture hot /> },
              ]}
            />
          </div>
        )
      }
      timeline={
        <CookTimeline
          result={result}
          index={index}
          ghost={ghost}
          forecast={forecast}
          axisMinutes={90}
          maxTempF={200}
          marks={[
            { tempF: WINGS_PULL_F, label: wingsText.doneMark(WINGS_PULL_F) },
            { tempF: cut.targets.safeF, label: wingsText.safeMark(cut.targets.safeF) },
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
      feedback={status === "done" && feedback ? <CookFeedback feedback={feedback} guess={cook.guessOutcome} options={{ rows: optionRows, why: wingsText.pick }} step={stepId} /> : null}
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
