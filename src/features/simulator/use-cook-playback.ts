"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/a11y/use-reduced-motion";
import type { CookResult } from "@/lib/sim/types";

/** A whole cook plays back in about this long; time skips forward, it never runs in real time. */
const PLAYBACK_MS = 4000;

export type CookStatus = "idle" | "running" | "done";

/**
 * Plays a precomputed cook. `index` is the sample on screen. Under reduced motion the cook jumps
 * straight to the end. The animation never changes the result; tests check the samples directly.
 */
/** `offScreen`: the cook was finished because the learner left the step, so don't announce it. */
export function useCookPlayback(onDone: (result: CookResult, offScreen: boolean) => void) {
  const reduced = useReducedMotion();
  const [result, setResult] = useState<CookResult | null>(null);
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<CookStatus>("idle");
  const frame = useRef<number | null>(null);
  /** The cook being played, until it finishes. */
  const playing = useRef<CookResult | null>(null);
  const doneRef = useRef(onDone);
  useEffect(() => {
    doneRef.current = onDone;
  });

  useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
      // Next hides a route you leave instead of unmounting it, and hiding runs this cleanup. A cook
      // stopped mid-playback would stay "Cooking…" for good, so finish it: the result is already known.
      const unfinished = playing.current;
      if (unfinished) {
        playing.current = null;
        setIndex(unfinished.samples.length - 1);
        setStatus("done");
        doneRef.current(unfinished, true);
      }
    },
    [],
  );

  const play = useCallback(
    (next: CookResult) => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      setResult(next);
      playing.current = null;
      const last = next.samples.length - 1;
      if (reduced) {
        setIndex(last);
        setStatus("done");
        doneRef.current(next, false);
        return;
      }
      setIndex(0);
      setStatus("running");
      playing.current = next;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / PLAYBACK_MS);
        setIndex(Math.round(t * last));
        if (t < 1) {
          frame.current = requestAnimationFrame(tick);
        } else {
          frame.current = null;
          playing.current = null;
          setStatus("done");
          doneRef.current(next, false);
        }
      };
      frame.current = requestAnimationFrame(tick);
    },
    [reduced],
  );

  /** Back to "ready" (e.g. the learner changed the decision): the old result must not stay on screen. */
  const clear = useCallback(() => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    playing.current = null;
    setResult(null);
    setIndex(0);
    setStatus("idle");
  }, []);

  const sample = result?.samples[index] ?? null;
  return { result, index, sample, status, play, clear };
}
