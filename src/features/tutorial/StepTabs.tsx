"use client";

import Link from "next/link";
import { STEPS, stepIndex, type StepId } from "@/content/steps";
import { ArrowIcon, TickIcon } from "@/components/ui/Icons";
import { useTutorial } from "./tutorial-context";

/**
 * Tear-off tabs along the flyer's bottom edge. Done steps are torn to a stub with a tick, the current
 * tab is black "You are here", the rest are numbered. Every state is a word, not just a shape.
 */
export function StepTabs({ current }: { current: StepId }) {
  const { completed } = useTutorial();
  const i = stepIndex(current);
  const prev = STEPS[i - 1];
  const next = STEPS[i + 1];
  return (
    <nav aria-label="Lesson steps" className="flyer border-ink border-t-[3px] border-dashed">
      {/* DOM order = visual order = focus order at every width (WCAG 2.4.3): Back, tabs, Next.
          Below xl they stack in three rows: six tabs in one row only fit from ~1280px (measured: at 768
          a tab got 51px and the labels spilled out). */}
      <div className="flex flex-col gap-3 px-2 py-3 xl:flex-row xl:items-stretch xl:gap-1 xl:py-0">
        <div className="flex items-center xl:w-44 xl:shrink-0 xl:justify-center xl:py-4 short-xl:py-3">
          {prev ? <NavLink href={`/learn/${prev.id}`} dir="left" label={prev.short} srPrefix="Back to" /> : (
            <NavLink href="/" dir="left" label="Intro" srPrefix="Back to" />
          )}
        </div>
        <ol className="grid w-full grid-cols-6 gap-1">
          {STEPS.map((s, idx) => {
            const here = s.id === current;
            const done = completed.includes(s.id) && !here;
            return (
              <li key={s.id} className="flex">
                <Link
                  href={`/learn/${s.id}`}
                  prefetch
                  aria-current={here ? "step" : undefined}
                  className={[
                    "flex w-full flex-col items-center justify-center text-center uppercase",
                    "transition-[min-height] duration-300 ease-(--ease-paper)",
                    here
                      ? "bg-ink text-flyer font-display min-h-20 text-lg sm:text-2xl xl:min-h-24 short-xl:min-h-20 xl:text-3xl"
                      : done
                        ? "self-start text-[0.7rem] leading-tight font-extrabold normal-case sm:text-sm"
                        : "font-display border-ink min-h-20 border-x-2 border-dashed text-base sm:text-xl xl:min-h-24 short-xl:min-h-20 xl:text-2xl",
                  ].join(" ")}
                >
                  {done ? (
                    // Tick above the name on narrow tabs, beside it from xl, so names are never cut.
                    // The torn clip-path sits on this inner span: on the link it clipped away the focus ring.
                    <span className="torn bg-paper/70 flex min-h-16 w-full flex-col items-center justify-start gap-0.5 px-0.5 pt-1.5 pb-5 xl:min-h-11 xl:flex-row xl:justify-center xl:gap-1 xl:pt-1 xl:pb-3">
                      <span className="bg-ink text-flyer grid size-5 place-items-center rounded-full">
                        <TickIcon className="size-3.5" />
                      </span>
                      {s.short}
                      <span className="sr-only"> (done)</span>
                    </span>
                  ) : (
                    <>
                      {/* Position stays visible: "3 of 6" on the current tab, plain numbers on the rest. */}
                      <span className={`font-sans text-xs font-extrabold ${here ? "text-paper" : ""}`}>
                        {here ? `${idx + 1} of ${STEPS.length}` : idx + 1}
                      </span>
                      <span>{s.short}</span>
                      {here ? (
                        // aria-hidden: aria-current="step" already says "current"; this would say it twice.
                        <span aria-hidden="true" className="text-paper mt-1 flex items-center gap-1 font-sans text-[0.7rem] font-extrabold tracking-wider whitespace-nowrap sm:text-xs">
                          <ArrowIcon dir="up" className="size-3" />
                          <span className="hidden xl:inline">You are&nbsp;</span>here
                        </span>
                      ) : null}
                    </>
                  )}
                </Link>
              </li>
            );
          })}
        </ol>
        <div className="flex items-center justify-end xl:w-48 xl:shrink-0 xl:justify-center xl:py-4 short-xl:py-3">
          {next ? <NavLink href={`/learn/${next.id}`} dir="right" label={next.short} srPrefix="Next:" primary /> : (
            <NavLink href="/" dir="right" label="Finish" srPrefix="" primary />
          )}
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, dir, label, srPrefix, primary }: { href: string; dir: "left" | "right"; label: string; srPrefix: string; primary?: boolean }) {
  return (
    <Link
      href={href}
      prefetch
      className={[
        "border-ink font-display flex min-h-12 items-center gap-2 border-4 px-4 py-2 text-xl uppercase shadow-[5px_5px_0_var(--color-ink)] sm:text-2xl",
        primary ? "bg-ink text-flyer" : "bg-paper",
      ].join(" ")}
    >
      {dir === "left" ? <ArrowIcon dir="left" /> : null}
      <span className="sr-only">{srPrefix} </span>
      {label}
      {dir === "right" ? <ArrowIcon dir="right" /> : null}
    </Link>
  );
}
