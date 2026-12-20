import { quizText } from "@/content/quiz";
import { formatDuration, formatTemp } from "@/lib/sim/format";
import type { ReviewCook } from "@/lib/sim/review";
import { MiniCook } from "./MiniCook";

/** Top of the shared temperature scale: above the hottest pull (ribs, ~200°F). */
const MAX_TEMP_F = 215;

function setting(cook: ReviewCook): string {
  const t = quizText.cooks;
  if (cook.cut === "wings") return t.wings(cook.wingPlan);
  if (cook.cut === "ribs") return t.ribs(cook.pitF, cook.wrap);
  return t.triTip();
}

/**
 * The three cooks on one time scale and one temperature scale: three very different lengths, each ended
 * by a temperature. Each row's words say what its chart shows, so the charts themselves are decorative.
 */
export function ThreeCooks({ cooks }: { cooks: ReviewCook[] }) {
  const t = quizText.cooks;
  const axisMinutes = Math.max(60, Math.ceil(Math.max(...cooks.map((c) => c.result.totalMinutes)) / 60) * 60);
  return (
    <section aria-labelledby="cooks-title" className="min-w-0">
      <h2 id="cooks-title" className="font-display text-3xl uppercase sm:text-4xl">
        {t.title}
      </h2>
      <div className="paper toner-shadow mt-3 p-5 sm:p-6">
        <ul className="grid">
          {cooks.map((cook, i) => (
            <li
              key={cook.cut}
              data-testid={`cook-${cook.cut}`}
              className={`grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-3 md:grid-cols-[17rem_minmax(0,1fr)] md:items-center ${i ? "border-ink mt-5 border-t-3 pt-5" : ""}`}
            >
              <div className="min-w-0">
                <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-display text-2xl leading-tight uppercase">{t.cut[cook.cut]}</span>
                  <span className={cook.own ? "bg-ink text-flyer font-display px-2 py-0.5 tracking-wide uppercase" : "border-ink font-display border-2 border-dashed px-2 py-0.5 tracking-wide uppercase"}>
                    {cook.own ? t.own : t.plan}
                  </span>
                </h3>
                <p className="mt-1 text-sm font-bold">{setting(cook)}</p>
                <dl className="mt-2 grid grid-cols-2 gap-x-4">
                  <div>
                    <dt className="text-xs font-extrabold tracking-wide uppercase">{t.took}</dt>
                    <dd className="font-display text-[1.6rem] leading-tight whitespace-nowrap sm:text-3xl">{formatDuration(cook.result.totalMinutes)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-extrabold tracking-wide uppercase">{t.endedBy}</dt>
                    {cook.result.timedOut ? (
                      <dd className="leading-tight font-extrabold">{t.timedOut(cook.result.pulledAtF)}</dd>
                    ) : (
                      <dd>
                        <span className="font-display block text-[1.6rem] leading-tight sm:text-3xl">{formatTemp(cook.result.pulledAtF)}</span>
                        <span className="block text-xs font-extrabold">{t.onProbe}</span>
                      </dd>
                    )}
                  </div>
                </dl>
              </div>
              <MiniCook result={cook.result} plan={!cook.own} axisMinutes={axisMinutes} maxTempF={MAX_TEMP_F} />
            </li>
          ))}
        </ul>
        <p className="mt-2 text-right text-xs font-bold">{t.chartLabel}</p>
        {cooks.some((c) => !c.own) ? <p className="mt-3 text-sm font-bold">{t.planNote}</p> : null}
        <p data-testid="cooks-rule" className="border-ink mt-4 border-t-3 pt-4 text-lg leading-snug font-extrabold">
          {t.rule(cooks.map((c) => formatDuration(c.result.totalMinutes)))}
        </p>
      </div>
    </section>
  );
}
