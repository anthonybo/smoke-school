"use client";

import { useEffect, useState } from "react";
import { PelletGrill } from "@/components/illustrations/PelletGrill";
import { RibsOnGrate } from "@/components/illustrations/meats";
import { PictureChoice } from "@/components/ui/PictureChoice";
import { ribsText } from "@/content/cooks";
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
import { evaluateRibs, type Feedback } from "@/lib/sim/evaluate";
import { simulateCook } from "@/lib/sim/model";
import { RIBS_DONE_F, RIBS_PIT_OPTIONS, ribsPlan } from "@/lib/sim/plans";
import type { CookResult, WrapKind } from "@/lib/sim/types";
import { FoilPicture, NoWrapPicture, PaperPicture } from "./wrap-pictures";

const cut = CUTS.ribs;

export function RibsStep({ stepId }: { stepId: StepId }) {
  const { complete, announce, guideHidden } = useTutorial();
  const [pit, setPit] = useState(250);
  const [wrap, setWrap] = useState<WrapKind | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [ghost, setGhost] = useState<CookResult | null>(null);
  const [nudge, setNudge] = useState<string | null>(null);
  const { result, index, sample, status, play, clear } = useCookPlayback((r, offScreen) => {
    if (!wrap) return;
    const fb = evaluateRibs(cut, ribsPlan(pit, wrap), r, wrap);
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
    if (!wrap) {
      setNudge(ribsText.needWrap);
      announce(ribsText.needWrap);
      return;
    }
    setNudge(null);
    if (result) setGhost(result);
    setFeedback(null);
    announce("Cook started.");
    play(simulateCook(cut, ribsPlan(pit, wrap)));
  }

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
    nudge ??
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
      onStart={start}
      grill={
        <PelletGrill
          label={status === "idle" ? ribsText.idleLabel : ribsText.grillLabel}
          meat={status === "idle" ? null : <RibsOnGrate wrap={wrappedNow && status !== "done" ? (wrap as "foil" | "paper") : null} progress={status === "done" ? 1 : result ? index / Math.max(1, result.samples.length - 1) : 0} />}
          pitF={status === "idle" ? pit : (sample?.pitF ?? pit)}
          pipF={sample?.coreF ?? cut.startTempF}
          pipFace={!guideHidden}
          pipMood={status === "done" ? "happy" : inStall && status === "running" ? "worried" : "neutral"}
          smoking={status === "running"}
        />
      }
      insideF={status === "idle" ? null : (sample?.coreF ?? null)}
      controller={<PitController value={pit} options={RIBS_PIT_OPTIONS} onChange={status === "running" ? undefined : (v) => { setPit(v); rearm(); }} />}
      bubble={<GuideBubble text={bubble} />}
      decision={
        <PictureChoice<WrapKind>
          legend="Wrap at the stall"
          value={wrap}
          onChange={(v) => {
            setWrap(v);
            rearm();
            setNudge(null);
          }}
          disabled={status === "running"}
          options={[
            { value: "foil", label: "Foil", picture: <FoilPicture /> },
            { value: "paper", label: "Paper", picture: <PaperPicture /> },
            { value: "none", label: "No wrap", picture: <NoWrapPicture /> },
          ]}
        />
      }
      timeline={
        <CookTimeline
          result={result}
          index={index}
          ghost={ghost}
          forecast={simulateCook(cut, ribsPlan(pit, wrap ?? "none"))}
          band={{ fromF: 150, toF: 170, label: "STALL 150–170°F", short: "STALL" }}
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
      feedback={status === "done" && feedback ? <CookFeedback feedback={feedback} step={stepId} /> : null}
    />
  );
}
