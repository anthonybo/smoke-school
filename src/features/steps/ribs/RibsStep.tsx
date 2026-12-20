"use client";

import { useEffect, useMemo, useState } from "react";
import { PelletGrill } from "@/components/illustrations/PelletGrill";
import { RibsOnGrate } from "@/components/illustrations/meats";
import { PictureChoice } from "@/components/ui/PictureChoice";
import { guessText, ribsGuess, ribsText } from "@/content/cooks";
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
import { evaluateRibs } from "@/lib/sim/evaluate";
import { ribsGuessOptions, ribsGuessResult } from "@/lib/sim/guess";
import { simulateCook } from "@/lib/sim/model";
import { RIBS_DONE_F, RIBS_METHOD_WRAP, RIBS_PIT_OPTIONS, ribsPlan } from "@/lib/sim/plans";
import { WRAP_KINDS, type CookResult, type WrapKind } from "@/lib/sim/types";
import { FoilPicture, NoWrapPicture, PaperPicture } from "./wrap-pictures";

const cut = CUTS.ribs;

/** The guess as it was made: a time, for one pit temperature and wrap. Later cooks are held against it. */
interface RibsGuess {
  value: WrapKind;
  minutes: number;
  pitF: number;
  wrap: WrapKind;
}

export function RibsStep({ stepId }: { stepId: StepId }) {
  const { announce, guideHidden, note } = useTutorial();
  const [pit, setPit] = useState(250);
  const [wrap, setWrap] = useState<WrapKind | null>(null);
  /** Cooks run in this visit, as "pit:wrap", for the side-by-side on the result card. */
  const [cooked, setCooked] = useState<string[]>([]);
  const forecast = useMemo(() => simulateCook(cut, ribsPlan(pit, wrap ?? "none")), [pit, wrap]);
  const { planRef, guessRef, ...cook } = usePredictedCook<RibsGuess>({
    stepId,
    cook: wrap ? forecast : null,
    needDecisionLabel: ribsText.pickWrap,
    needDecision: ribsText.needWrap,
    question: ribsGuess.legend(RIBS_DONE_F),
    evaluate: (r) => evaluateRibs(cut, ribsPlan(pit, wrap ?? "none"), r, wrap ?? "none"),
    outcome: (g, r) =>
      ribsGuess.outcome(g, { pitF: pit, wrap: wrap ?? "none", doneF: RIBS_DONE_F, ...ribsGuessResult(cut, pit, g.minutes, r) }),
    onCooked: () => {
      if (!wrap) return;
      note({ ribs: { pitF: pit, wrap } });
      setCooked((c) => (c.includes(`${pit}:${wrap}`) ? c : [...c, `${pit}:${wrap}`]));
    },
  });
  const { result, index, sample, status, feedback, ghost, guess } = cook;
  // The three wraps at this pit temperature: a wrap shows its result once it has been cooked.
  const optionRows = WRAP_KINDS.map((w) => {
    const plan = ribsPlan(pit, w);
    return {
      label: ribsText.wraps[w],
      result: cooked.includes(`${pit}:${w}`) ? evaluateRibs(cut, plan, simulateCook(cut, plan), w).short : null,
      current: w === wrap,
      pick: w === RIBS_METHOD_WRAP,
    };
  });
  const planToStall = useMemo(() => untilStall(forecast), [forecast]);
  const guessOptions = useMemo(() => (wrap ? ribsGuessOptions(cut, pit, wrap) : []), [pit, wrap]);

  const minute = sample?.minute ?? 0;
  const ev = (k: string) => result?.events.find((e) => e.kind === k);
  const wrappedNow =
    status !== "idle" && wrap !== "none" && wrap && (ev("wrap")?.minute ?? Infinity) <= minute && (ev("unwrap")?.minute ?? Infinity) > minute;
  const inStall = (ev("stall-start")?.minute ?? Infinity) <= minute && (ev("stall-end")?.minute ?? Infinity) > minute;

  // The stall and the wrap are the lesson's turning points: say them, once each, not just show them.
  const phase = status === "running" ? (wrappedNow ? "wrapped" : inStall ? "stall" : "climbing") : null;
  useEffect(() => {
    if (phase === "stall") announce(ribsText.stall);
    else if (phase === "wrapped") announce(ribsText.wrapped);
  }, [phase, announce]);

  const bubble =
    cook.prompt ??
    (status === "done" && feedback
      ? feedback.pip
      : status === "running"
        ? wrappedNow
          ? ribsText.wrapped
          : inStall
            ? ribsText.stall
            : ribsText.climbing
        : ribsText.intro);

  return (
    <CookStage
      status={status}
      startLabel={cook.startLabel}
      notReady={cook.notReady}
      onStart={cook.start}
      grill={
        <PelletGrill
          label={status === "idle" ? ribsText.idleLabel : ribsText.grillLabel}
          meat={status === "idle" ? null : <RibsOnGrate wrap={wrappedNow && status !== "done" ? (wrap as "foil" | "paper") : null} progress={status === "done" ? 1 : result ? index / Math.max(1, result.samples.length - 1) : 0} />}
          pitF={status === "idle" ? pit : (sample?.pitF ?? pit)}
          pipF={sample?.coreF ?? cut.startTempF}
          pipFace={!guideHidden}
          pipMood={status === "done" ? "happy" : inStall && status === "running" ? "worried" : "neutral"}
          pipCheer={status === "done" && feedback?.tone === "good" ? 1 : 0}
          smoking={status === "running"}
        />
      }
      insideF={status === "idle" ? null : (sample?.coreF ?? null)}
      controller={<PitController value={pit} options={RIBS_PIT_OPTIONS} onChange={status === "running" ? undefined : (v) => { setPit(v); cook.decided(); }} />}
      bubble={<GuideBubble text={bubble} />}
      decision={
        cook.stage === "guess" && wrap ? (
          <GuessPanel<WrapKind>
            summary={ribsGuess.summary(pit, wrap)}
            onChange={cook.change}
            legend={ribsGuess.legend(RIBS_DONE_F)}
            options={guessOptions.map((o) => ({ value: o.value, label: ribsGuess.option(o.minutes) }))}
            value={guess?.value ?? null}
            onPick={(value) => cook.pick({ value, minutes: guessOptions.find((o) => o.value === value)!.minutes, pitF: pit, wrap })}
            locked={status === "running"}
            guessRef={guessRef}
            nudged={cook.nudged}
          />
        ) : (
          <div ref={planRef} className={`min-w-0 ${cook.nudgedPlan ? "outline-ink outline-4 outline-offset-4 outline-dashed" : ""}`}>
            <PictureChoice<WrapKind>
              legend={ribsText.wrapLegend}
              value={wrap}
              onChange={(v) => {
                setWrap(v);
                cook.decided();
              }}
              disabled={status === "running"}
              options={[
                { value: "foil", label: ribsText.wraps.foil, picture: <FoilPicture /> },
                { value: "paper", label: ribsText.wraps.paper, picture: <PaperPicture /> },
                { value: "none", label: ribsText.wraps.none, picture: <NoWrapPicture /> },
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
          // Before the first cook the plan line stops where the stall begins: the rest is the guess.
          forecast={cook.asked ? forecast : planToStall}
          guess={guess ? { kind: "time", minute: guess.minutes, label: guessText.tag, short: guessText.tagShort, text: ribsGuess.chart(guess.minutes) } : null}
          band={{ fromF: 150, toF: 170, label: ribsText.stallBand, short: ribsText.stallBandShort }}
          axisMinutes={300}
          height={128}
          maxTempF={230}
          marks={[
            { tempF: RIBS_DONE_F, label: ribsText.doneMark },
            { tempF: cut.targets.safeF, label: ribsText.safeMark, short: ribsText.safeMarkShort },
          ]}
        />
      }
      data={
        result && status === "done" ? (
          <CookData result={result} />
        ) : (
          <p className="text-sm font-bold">
            {ghost ? ribsText.chartRepeat : ribsText.chartIdle}
          </p>
        )
      }
      feedback={status === "done" && feedback ? <CookFeedback feedback={feedback} guess={cook.guessOutcome} options={{ rows: optionRows, why: ribsText.pick }} step={stepId} /> : null}
    />
  );
}

/** The cook as planned up to the stall, so the dashed plan doesn't give the finish time away. */
function untilStall(plan: CookResult): CookResult {
  const at = plan.events.find((e) => e.kind === "stall-start")?.minute;
  if (at === undefined) return plan;
  return { ...plan, samples: plan.samples.filter((s) => s.minute <= at), totalMinutes: at };
}
