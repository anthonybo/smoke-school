"use client";

import { useState } from "react";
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
type PullOption = `${(typeof TRI_TIP_PULL_OPTIONS)[number]}`;

export function TriTipStep({ stepId }: { stepId: StepId }) {
  const { guideHidden, note } = useTutorial();
  const [pull, setPull] = useState<PullOption | null>(null);
  const pullF = pull ? Number(pull) : null;
  const forecast = simulateCook(cut, triTipPlan(pullF ?? TRI_TIP_METHOD_PULL_F));
  // The guess is relative to the pull ("10°F higher"), so it holds for any later pull.
  const { planRef, guessRef, ...cook } = usePredictedCook<{ value: TriTipGuessId; riseF: number }>({
    stepId,
    cook: pullF === null ? null : forecast,
    needDecision: triTipText.needPull,
    question: `${triTipGuess.legend}…`,
    evaluate: (r) => evaluateTriTip(cut, r),
    outcome: (g, r) => triTipGuess.outcome({ id: g.value, riseF: g.riseF }, { pullF: r.pulledAtF, finalF: r.finalCoreF }),
    onCooked: (r) => note({ triTip: r.pulledAtF }),
  });
  const { result, index, sample, status, feedback, ghost, guess } = cook;
  const guessOptions = pullF === null ? [] : triTipGuessOptions(cut, pullF);
  const guessEndF = guess && pullF !== null ? pullF + guess.riseF : null;

  const done = status === "done" && result;
  // Least guided of the three: Pip states the goal, then explains once the cook is over.
  const bubble = cook.prompt ?? (done && feedback ? feedback.pip : triTipText.intro);

  return (
    <CookStage
      status={status}
      startLabel={cook.startLabel}
      onStart={cook.start}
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
          />
        ) : (
          <div ref={planRef} className="min-w-0">
            <PictureChoice<PullOption>
              legend="Pull it at"
              size="compact"
              value={pull}
              onChange={(v) => {
                setPull(v);
                cook.decided();
              }}
              disabled={status === "running"}
              options={TRI_TIP_PULL_OPTIONS.map((t) => ({ value: `${t}` as PullOption, label: `${t}°F` }))}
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
      feedback={done && feedback ? <CookFeedback feedback={feedback} guess={cook.guessOutcome} step={stepId} /> : null}
    />
  );
}
