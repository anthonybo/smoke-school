import type { Metadata } from "next";
import { STEPS, getStep, stepIndex, type StepId } from "@/content/steps";

/**
 * Each step has its own static route (learn/basics/page.tsx, ...), not one learn/[step] route. With
 * Partial Prefetching, anything that depends on a URL param is left out of a route's prefetched App
 * Shell, so the old dynamic route waited for the step on every click (and flashed a placeholder).
 * Static routes have no URL data: the prefetched shell is the whole step.
 */
export function stepMetadata(id: StepId): Metadata {
  return { title: `Step ${stepIndex(id) + 1} of ${STEPS.length}: ${getStep(id).short}` };
}
