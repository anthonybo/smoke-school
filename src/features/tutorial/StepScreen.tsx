"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { getStep, type StepId } from "@/content/steps";
import { STEP_COMPONENTS } from "@/features/steps/registry";
import { StepTabs } from "./StepTabs";
import { useTutorial } from "./tutorial-context";

/** The flyer for one step: header, the step's body, tear-off tabs. Focus moves to the heading on arrival. */
export function StepScreen({ stepId }: { stepId: StepId }) {
  const step = getStep(stepId);
  const heading = useRef<HTMLHeadingElement>(null);
  const { arrivedAt, visit, generation } = useTutorial();
  const Body = STEP_COMPONENTS[stepId];

  useEffect(() => {
    visit(stepId);
    // Not on first load (the skip link and page order should stay first), only on moving between steps.
    if (arrivedAt(stepId)) heading.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once per step arrival
  }, [stepId]);

  return (
    <div className="mx-auto max-w-[1440px] px-2 py-3 sm:px-6 sm:py-5">
      <div className="lg:-rotate-[0.3deg] shadow-[0_10px_14px_rgba(40,20,0,0.45)]">
        <main className="flyer relative px-4 pt-5 pb-6 sm:px-10 sm:pt-6 lg:pb-4 xl:pt-4">
          <span aria-hidden="true" className="pin left-3" />
          <span aria-hidden="true" className="pin right-3" />
          <header className="relative z-10 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href="/" className="bg-ink text-flyer font-display inline-block px-3 py-1 text-xl tracking-wider uppercase sm:text-2xl">
                Smoke School
              </Link>
            </div>
            <h1
              ref={heading}
              tabIndex={-1}
              className="font-display mt-3 text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] text-balance uppercase"
            >
              {step.title}
            </h1>
            <p className="paper mt-4 inline-block -rotate-[0.6deg] px-4 py-1.5 text-lg font-extrabold sm:text-xl short-xl:mt-2">
              {step.instruction}
            </p>
          </header>
          <div className="mt-6 xl:mt-4 short-xl:mt-3">
            <Body key={generation} stepId={stepId} />
          </div>
        </main>
        <StepTabs current={stepId} />
      </div>
    </div>
  );
}
