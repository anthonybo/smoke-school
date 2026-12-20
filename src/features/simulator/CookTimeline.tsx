"use client";

import { useElementWidth } from "@/lib/a11y/use-element-width";
import type { CookResult, Sample } from "@/lib/sim/types";

export interface TimelineMark {
  tempF: number;
  label: string;
  /** Used on narrow charts (under NARROW px), where the full label would run into the tags. */
  short?: string;
}

const NARROW = 480;

interface Props {
  /** The run on screen, revealed up to `index`. */
  result: CookResult | null;
  index: number;
  /** The plan before any cook: a dashed forecast of the current settings. */
  forecast?: CookResult | null;
  /** The previous run, dotted and labelled "Last cook", for comparison. */
  ghost?: CookResult | null;
  axisMinutes: number;
  maxTempF: number;
  /** Labelled temperature lines; these are the axis labels (no unlabelled scale numbers). */
  marks: TimelineMark[];
  /** A labelled horizontal band, e.g. the ribs stall at 150–170°F. */
  band?: { fromF: number; toF: number; label: string; short?: string };
  /** Show the post-pull carryover (sear + rest) once the cook is done. */
  carryover?: { show: boolean; label: string };
  /** Chart height in px; the ribs step uses more so the stall band reads. */
  height?: number;
}

const DEFAULT_H = 112;
const PAD = { l: 12, r: 16, t: 14, b: 26 };
const MIN_F = 30;
const INK = "#151515";
const FONT = "var(--font-franklin)";
const PAPER = "#F4F4F0";
/** A paper halo behind chart words, so a line running under one never makes it unreadable. */
const HALO = { stroke: PAPER, strokeWidth: 4, paintOrder: "stroke" as const, strokeLinejoin: "round" as const };
/** Room after the pull for the carryover tail and its two-line label. */
const CARRY_MIN = 55;

/**
 * The cook curve: the flyer's organizing line. Decorative to screen readers; the summary sentence and
 * the data table carry the same information as text. Every line carries a word, never style alone.
 */
export function CookTimeline({ result, index, forecast, ghost, axisMinutes, maxTempF, marks, band, carryover, height = DEFAULT_H }: Props) {
  const H = height;
  const [ref, width] = useElementWidth<HTMLDivElement>(1000);
  const spanMin =
    Math.max(axisMinutes, result?.totalMinutes ?? 0, ghost?.totalMinutes ?? 0, forecast?.totalMinutes ?? 0) +
    (carryover ? CARRY_MIN : 0);
  const x = (m: number) => PAD.l + (m / spanMin) * (width - PAD.l - PAD.r);
  const y = (f: number) => PAD.t + (1 - (f - MIN_F) / (maxTempF - MIN_F)) * (H - PAD.t - PAD.b);
  const path = (samples: Sample[]) =>
    samples.map((s, i) => `${i ? "L" : "M"}${x(s.minute).toFixed(1)} ${y(s.coreF).toFixed(1)}`).join(" ");

  const shown = result ? result.samples.slice(0, index + 1) : [];
  const now = shown.at(-1);
  const finished = result !== null && index >= result.samples.length - 1;
  const hours = Math.ceil(spanMin / 60);
  const baseTick = spanMin <= 150 ? 15 : 60;
  // Thin the ticks on narrow charts so their labels never overlap (about 44px apart at least).
  const tickEvery = (spanMin / baseTick) * 44 > width - PAD.l - PAD.r ? baseTick * 2 : baseTick;
  const stallStart = result?.events.find((e) => e.kind === "stall-start");
  const stallEnd = result?.events.find((e) => e.kind === "stall-end");
  const stallTo = stallEnd && now && stallEnd.minute <= now.minute ? stallEnd.minute : now?.minute;
  const endOf = (r: CookResult) => r.samples.at(-1)!;

  return (
    <div ref={ref} className="paper w-full min-w-0 overflow-hidden">
      <svg height={H} viewBox={`0 0 ${width} ${H}`} aria-hidden="true" className="block w-full">
        <defs>
          <pattern id="tl-ht" width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.3" fill={INK} />
          </pattern>
        </defs>
        {band ? (
          <g>
            <rect x={PAD.l} y={y(band.toF)} width={width - PAD.l - PAD.r} height={y(band.fromF) - y(band.toF)} fill="url(#tl-ht)" opacity=".4" />
            {/* Once the cook reaches it, shade the time it spent in the stall: the flat stretch. */}
            {stallStart && stallTo !== undefined && stallStart.minute <= stallTo ? (
              <rect x={x(stallStart.minute)} y={PAD.t} width={Math.max(0, x(stallTo) - x(stallStart.minute))} height={H - PAD.t - PAD.b} fill="url(#tl-ht)" opacity=".35" />
            ) : null}
            {/* At the band's right end: the target labels own the left, and by the right edge the curve is
                long past the stall (it ends high, top-right). */}
            <Tag x={width - PAD.r} y={y(band.fromF) + 9} text={width < NARROW && band.short ? band.short : band.label} />
          </g>
        ) : null}
        {marks.map((m, i) => (
          <g key={m.label}>
            <path d={`M${PAD.l} ${y(m.tempF)} H${width - PAD.r}`} stroke={INK} strokeWidth="1.5" strokeDasharray="3 5" />
            {/* Top-left, where the curve is still cold and low; the right side is where it ends and the
                NOW/PULLED tag lands. Alternate sides of the line so close marks (165/175°F) never collide. */}
            <text x={PAD.l + 4} y={i % 2 === 0 ? y(m.tempF) - 4 : y(m.tempF) + 13} fontFamily={FONT} fontWeight="800" fontSize="12" fill={INK} {...HALO}>
              {width < NARROW && m.short ? m.short : m.label}
            </text>
          </g>
        ))}
        <path d={`M${PAD.l} ${H - PAD.b} H${width - PAD.r}`} stroke={INK} strokeWidth="3" />
        {Array.from({ length: Math.floor(spanMin / tickEvery) + 1 }, (_, i) => i * tickEvery).map((m) => (
          <text key={m} x={Math.max(x(m), PAD.l + 14)} y={H - 6} textAnchor="middle" fontFamily={FONT} fontWeight="800" fontSize="12" fill={INK}>
            {baseTick === 60 ? `${m / 60}${m === 0 || m / 60 === hours ? " h" : ""}` : `${m}${m === 0 ? " min" : ""}`}
          </text>
        ))}

        {forecast && !result ? (
          <g>
            <path d={path(forecast.samples)} fill="none" stroke={INK} strokeWidth="4" strokeDasharray="10 8" />
            {/* Mid-line, under the curve: the line's end is where the target labels sit. */}
            <PlanTag sample={forecast.samples[Math.floor(forecast.samples.length * 0.55)] ?? endOf(forecast)} x={x} y={y} />
          </g>
        ) : null}
        {ghost ? (
          <g>
            <path d={path(ghost.samples)} fill="none" stroke={INK} strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" />
            <text x={Math.min(x(endOf(ghost).minute) + 6, width - PAD.r - 52)} y={y(endOf(ghost).coreF) + 14} fontFamily={FONT} fontWeight="800" fontSize="11" fill={INK} {...HALO}>
              Last cook
            </text>
          </g>
        ) : null}
        {shown.length > 1 ? <path d={path(shown)} fill="none" stroke={INK} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" /> : null}
        {carryover?.show && result ? (
          <g>
            <path d={`M${x(result.totalMinutes)} ${y(result.pulledAtF)} Q${x(result.totalMinutes + 8)} ${y(result.finalCoreF)} ${x(result.totalMinutes + 18)} ${y(result.finalCoreF)}`} fill="none" stroke={INK} strokeWidth="4" strokeDasharray="2 6" strokeLinecap="round" />
            {/* Just under the end of the tail it describes, in the room CARRY_MIN keeps after the pull
                (below it: the NOW/PULLED tag owns the top). */}
            <text x={x(result.totalMinutes + 18) + 4} y={y(result.finalCoreF) + 16} fontFamily={FONT} fontWeight="800" fontSize="11" fill={INK} {...HALO}>
              {carryover.label.split(": ").map((part, i) => (
                <tspan key={part} x={x(result.totalMinutes + 18) + 4} dy={i ? 13 : 0}>
                  {part}
                </tspan>
              ))}
            </text>
          </g>
        ) : null}
        {now ? (
          <g>
            <path d={`M${x(now.minute)} ${PAD.t} V${H - PAD.b}`} stroke={INK} strokeWidth="3" />
            {/* Right of the line when it fits (the target labels are on the left), else left of it. */}
            <Tag x={x(now.minute)} y={PAD.t - 2} text={finished ? "PULLED" : "NOW"} above right={x(now.minute) + 4 + tagWidth(finished ? "PULLED" : "NOW") <= width - 2} />
            <circle cx={x(now.minute)} cy={y(now.coreF)} r="8" fill="#2FB673" stroke={INK} strokeWidth="4" />
          </g>
        ) : null}
        {/* Bottom-right: the curve ends top-right, so this corner stays empty. */}
        <text x={width - PAD.r - 4} y={H - PAD.b - 6} textAnchor="end" fontFamily={FONT} fontWeight="700" fontSize="11" fill={INK} {...HALO}>
          {width >= 560 ? "Internal °F · simplified model" : "Internal °F"}
        </text>
      </svg>
    </div>
  );
}

function PlanTag({ sample, x, y }: { sample: Sample; x: (m: number) => number; y: (f: number) => number }) {
  return <Tag x={x(sample.minute) + 22} y={y(sample.coreF) + 26} text="PLAN" />;
}

/** A black toner tag with orange Anton caps, like the flyer's labels. */
const tagWidth = (text: string) => text.length * 9 + 12;

function Tag({ x, y, text, above, right }: { x: number; y: number; text: string; above?: boolean; right?: boolean }) {
  const w = tagWidth(text);
  const left = right ? x + 4 : Math.max(2, x - w - 4);
  const top = above ? Math.max(0, y - 2) : y - 22;
  return (
    <g>
      <rect x={left} y={top} width={w} height="18" fill={INK} />
      <text x={left + w / 2} y={top + 14} textAnchor="middle" fontFamily="var(--font-anton)" fontSize="13" letterSpacing="1" fill="#FF8A3D">
        {text}
      </text>
    </g>
  );
}
