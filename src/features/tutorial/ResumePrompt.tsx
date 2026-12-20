"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getStep, type StepId } from "@/content/steps";
import { clearProgress, getProgressStore } from "@/lib/progress/store";

/** "Continue at Ribs": offered, never a silent redirect. Loads after mount, so no hydration mismatch. */
export function ResumePrompt() {
  const [step, setStep] = useState<StepId | null>(null);
  useEffect(() => {
    void getProgressStore()
      .load()
      .then((p) => {
        // Also clears: Next re-shows this page with its old state, so a stale offer must go.
        setStep(p && (p.completed.length > 0 || p.lastStep !== "basics") ? p.lastStep : null);
      });
  }, []);
  if (!step) return null;
  return (
    <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
      <Link href={`/learn/${step}`} prefetch className="flex min-h-12 items-center font-extrabold underline underline-offset-4">
        Continue at {getStep(step).short}
      </Link>
      <button
        type="button"
        onClick={() => {
          void clearProgress();
          setStep(null);
          // This button disappears; put focus on the way forward rather than losing it to <body>.
          document.getElementById("start-lesson")?.focus();
        }}
        className="min-h-12 px-2 font-extrabold underline underline-offset-4"
      >
        Start over
      </button>
    </p>
  );
}
