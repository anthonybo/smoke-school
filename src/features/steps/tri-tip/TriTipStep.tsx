"use client";

import { useMemo, useState } from "react";
import { PelletGrill } from "@/components/illustrations/PelletGrill";
import { TriTipOnGrate } from "@/components/illustrations/meats";
import { PictureChoice } from "@/components/ui/PictureChoice";
import { triTipGuess, triTipText } from "@/content/cooks";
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
import { evaluateTriTip } from "@/lib/sim/evaluate";
import { type TriTipGuessId, triTipGuessOptions } from "@/lib/sim/guess";
import { simulateCook } from "@/lib/sim/model";
import { TRI_TIP_METHOD_PULL_F, TRI_TIP_PIT_F, TRI_TIP_PULL_OPTIONS, TRI_TIP_SEAR_PIT_F, triTipPlan } from "@/lib/sim/plans";

const cut = CUTS["tri-tip"];
/** The middle of the medium-rare window: the line the chart marks as the target. */
const TRI_TIP_TARGET_F = Math.floor((cut.targets.idealF[0] + cut.targets.idealF[1]) / 2);
type PullOption = `${(typeof TRI_TIP_PULL_OPTIONS)[number]}`;

export function TriTipStep({ stepId }: { stepId: StepId }) {
  const { guideHidden, note } = useTutorial();
  const [pull, setPull] = useState<PullOption | null>(null);
  const pullF = pull ? Number(pull) : null;
  /** Pull temperatures cooked in this visit, for the side-by-side on the result card. */
  const [cooked, setCooked] = useState<number[]>([]);
  const forecast = useMemo(() => simulateCook(cut, triTipPlan(pullF ?? TRI_TIP_METHOD_PULL_F)), [pullF]);
  // The guess is relative to the pull ("10°F higher"), so it holds for any later pull.
  const { planRef, guessRef, ...cook } = usePredictedCook<{ value: TriTipGuessId; riseF: number }>({
    stepId,
    cook: pullF === null ? null : forecast,
    needDecisionLabel: triTipText.pickPull,
    needDecision: triTipText.needPull,
    question: triTipGuess.question,
    evaluate: (r) => evaluateTriTip(cut, r),
    outcome: (g, r) => triTipGuess.outcome({ id: g.value, riseF: g.riseF }, { pullF: r.pulledAtF, finalF: r.finalCoreF }),
    onCooked: (r) => {
      note({ triTip: r.pulledAtF });
      setCooked((c) => (c.includes(r.pulledAtF) ? c : [...c, r.pulledAtF]));
    },
  });
  const { result, index, sample, status, feedback, ghost, guess } = cook;
  const guessOptions = useMemo(() => (pullF === null ? [] : triTipGuessOptions(cut, pullF)), [pullF]);
  const guessEndF = guess && pullF !== null ? pullF + guess.riseF : null;

  // Every pull temperature side by side: one shows where it ended once it has been cooked.
  const optionRows = TRI_TIP_PULL_OPTIONS.map((f) => ({
    label: triTipText.pullOption(f),
    result: cooked.includes(f) ? evaluateTriTip(cut, simulateCook(cut, triTipPlan(f))).short : null,
    current: f === pullF,
    pick: f === TRI_TIP_METHOD_PULL_F,
  }));
  const done = status === "done" && result;
  // Least guided of the three: Pip states the goal, then explains once the cook is over.
  const bubble = cook.prompt ?? (done && feedback ? feedback.pip : triTipText.intro);

  return (
    <CookStage
      status={status}
      startLabel={cook.startLabel}
      notReady={cook.notReady}
      onStart={cook.start}
      grill={
        <PelletGrill
          label={status === "idle" ? triTipText.idleLabel : triTipText.grillLabel}
          meat={status === "idle" ? null : <TriTipOnGrate seared={Boolean(done)} />}
          pitF={done ? TRI_TIP_SEAR_PIT_F : (sample?.pitF ?? TRI_TIP_PIT_F)}
          pipF={done ? result.finalCoreF : (sample?.coreF ?? cut.startTempF)}
          pipFace={!guideHidden}
          pipMood={done ? (feedback?.tone === "good" ? "happy" : "worried") : "neutral"}
          pipCheer={done && feedback?.tone === "good" ? 1 : 0}
          smoking={status === "running"}
        />
      }
      insideF={status === "idle" ? null : done ? result.finalCoreF : (sample?.coreF ?? null)}
      controller={<PitController value={done ? TRI_TIP_SEAR_PIT_F : TRI_TIP_PIT_F} options={[TRI_TIP_PIT_F]} />}
      bubble={<GuideBubble text={bubble} />}
      decision={
        cook.stage === "guess" && pullF !== null ? (
          <GuessPanel<TriTipGuessId>
            summary={triTipGuess.summary(pullF)}
            onChange={cook.change}
            legend={triTipGuess.legend}
            options={guessOptions.map((o) => ({ value: o.value, label: triTipGuess.option(o.value, o.riseF), hint: `${o.endF}°F` }))}
            value={guess?.value ?? null}
            onPick={(value) => cook.pick({ value, riseF: guessOptions.find((o) => o.value === value)!.riseF })}
            locked={status === "running"}
            guessRef={guessRef}
            nudged={cook.nudged}
          />
        ) : (
          <div ref={planRef} className={`min-w-0 ${cook.nudgedPlan ? "outline-ink outline-4 outline-offset-4 outline-dashed" : ""}`}>
            <PictureChoice<PullOption>
              legend={triTipText.pullLegend}
              size="compact"
              value={pull}
              onChange={(v) => {
                setPull(v);
                cook.decided();
              }}
              disabled={status === "running"}
              options={TRI_TIP_PULL_OPTIONS.map((t) => ({ value: `${t}` as PullOption, label: triTipText.pullOption(t) }))}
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
          guess={
            guessEndF === null
              ? null
              : { kind: "temp", tempF: guessEndF, label: triTipGuess.mark(guessEndF), short: triTipGuess.markShort(guessEndF), text: triTipGuess.chart(guessEndF) }
          }
          axisMinutes={120}
          maxTempF={170}
          marks={[
            { tempF: cut.targets.safeF, label: triTipText.usdaMark },
            { tempF: TRI_TIP_TARGET_F, label: triTipText.targetMark, short: triTipText.targetMarkShort },
          ]}
          carryover={{ show: Boolean(done), lines: done ? triTipText.tail(result.finalCoreF) : [] }}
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
      feedback={done && feedback ? <CookFeedback feedback={feedback} guess={cook.guessOutcome} options={{ rows: optionRows, why: triTipText.pick }} step={stepId} /> : null}
    />
  );
}
