import Link from "next/link";
import { PelletGrill } from "@/components/illustrations/PelletGrill";
import { RibsOnGrate } from "@/components/illustrations/meats";
import { ArrowIcon } from "@/components/ui/Icons";
import { STEPS } from "@/content/steps";
import { ResumePrompt } from "@/features/tutorial/ResumePrompt";

export default function Home() {
  return (
    <div className="mx-auto max-w-[1440px] px-2 py-3 sm:px-6 sm:py-5">
      <main id="main" className="flyer relative px-5 pt-8 pb-10 shadow-[0_10px_14px_rgba(40,20,0,0.45)] sm:px-10 lg:-rotate-[0.3deg]">
        <span aria-hidden="true" className="pin left-3" />
        <span aria-hidden="true" className="pin right-3" />
        <div className="grid items-center gap-8 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.35fr)]">
          {/* One paper sheet for the message, one black action; resume links stay quiet beside it. */}
          <div className="flex flex-col gap-6">
            {/* The wordmark: SMOKE, then SCHOOL on a paper strip pinned at an angle (globals.css .wordmark).
                mb-2 because the tilted strip's corner dips below its own box. */}
            <h1 className="wordmark font-display mb-2 uppercase">
              <span className="sr-only">Smoke School</span>
              <span aria-hidden="true" className="block">Smoke</span>
              <span aria-hidden="true" className="wordmark-strip">School</span>
            </h1>
            <div className="bg-paper max-w-lg px-5 pt-4 pb-4.5">
              <p className="font-display mb-2 text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.05] uppercase">Cook to temperature, not time</p>
              <p className="text-[1.0625rem] leading-normal font-bold">
                Run three cooks on a pellet grill: wings, ribs and tri-tip. Set the pit, make the call, watch the meat&apos;s temperature, and see why. About 15 minutes.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link
                id="start-lesson"
                href="/learn/basics"
                prefetch
                className="bg-ink text-flyer font-display flex min-h-16 items-center gap-3 self-start px-7 text-[clamp(1.5rem,2.6vw,2.25rem)] uppercase shadow-[7px_7px_0_var(--color-paper)] sm:whitespace-nowrap"
              >
                Start the lesson <ArrowIcon dir="right" className="size-7" />
              </Link>
              <ResumePrompt />
            </div>
          </div>
          <div className="mx-auto w-full max-w-2xl xl:max-w-none">
            <PelletGrill
              label="Pellet grill with the lid open and a rack of ribs on the grate; Pip, a probe thermometer with a face, sits on the hopper with his probes in the ribs, reading 160 degrees"
              meat={<RibsOnGrate wrap={null} progress={0.75} />}
              pitF={250}
              pipF={160}
              smoking={false}
            />
          </div>
        </div>
        <section aria-labelledby="steps-title" className="mt-8">
          <h2 id="steps-title" className="font-display text-3xl uppercase">
            Six steps
          </h2>
          <ol className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {STEPS.map((s, i) => (
              <li key={s.id} className="paper px-3 py-2">
                <span className="text-sm font-extrabold">{i + 1}</span>
                <span className="font-display block text-xl uppercase">{s.short}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm font-bold">
            The cook times come from a simplified heat model, tuned to published cook times. It teaches the idea; it isn&apos;t a timer.
          </p>
        </section>
      </main>
    </div>
  );
}
