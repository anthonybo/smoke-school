"use client";

import { useElementWidth } from "@/lib/a11y/use-element-width";
import type { CookResult, Sample } from "@/lib/sim/types";
import { type Box, firstClear, textBox, textWidth } from "./chart-layout";
import { DISPLAY_FONT, FLYER, FONT, INK, PAPER, PIP_GREEN } from "./chart-theme";

export interface TimelineMark {
  tempF: number;
  label: string;
  /** Used on narrow charts (under NARROW px), where the full label would run into the tags. */
  short?: string;
}

/**
 * The learner's guess, drawn against the curve. "time": a flag planted on the time axis. "temp": a tick
 * where they said the meat would end, on the column where the carryover tail ends.
 */
export type TimelineGuess =
  | { kind: "time"; minute: number; label: string; short: string; text: string }
  | { kind: "temp"; tempF: number; label: string; short: string; text: string };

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
  carryover?: { show: boolean; lines: string[] };
  /** Chart height in px; the ribs step uses more so the stall band reads. */
  height?: number;
  /** `text` is the marker in words, for screen readers (the chart itself is hidden from them). */
  guess?: TimelineGuess | null;
}

const DEFAULT_H = 112;
const PAD = { l: 12, r: 16, t: 14, b: 26 };
const MIN_F = 30;
/** A paper halo behind chart words, so a line running under one never makes it unreadable. */
const HALO = { stroke: PAPER, strokeWidth: 4, paintOrder: "stroke" as const, strokeLinejoin: "round" as const };
/** Room after the pull for the carryover tail and its label. */
const CARRY_MIN = 55;
/** The tail ends this many minutes after the pull. */
const TAIL_MIN = 18;
const LINE = 12;
const GHOST_TEXT = "Last cook";

/**
 * The cook curve: the flyer's organizing line. Decorative to screen readers; the summary sentence and
 * the data table carry the same information as text. Every line carries a word, never style alone.
 */
export function CookTimeline({ result, index, forecast, ghost, axisMinutes, maxTempF, marks, band, carryover, height = DEFAULT_H, guess }: Props) {
  const H = height;
  const [ref, width] = useElementWidth<HTMLDivElement>(1000);
  const spanMin =
    Math.max(
      axisMinutes,
      result?.totalMinutes ?? 0,
      ghost?.totalMinutes ?? 0,
      forecast?.totalMinutes ?? 0,
      guess?.kind === "time" ? guess.minute : 0,
    ) + (carryover ? CARRY_MIN : 0);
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
  const narrow = width < NARROW;
  const base = H - PAD.b;
  const points = (samples: Sample[]) => samples.map((s) => ({ x: x(s.minute), y: y(s.coreF) }));
  const tagBox = (tx: number, ty: number, text: string, above?: boolean, right?: boolean): Box => {
    const l = right ? tx + 4 : Math.max(2, tx - tagWidth(text) - 4);
    const t = above ? Math.max(0, ty - 2) : ty - 22;
    return { l, t, r: l + tagWidth(text), b: t + 18 };
  };

  // Fixed labels first; the movable ones (PLAN, "Last cook") then take the first clear spot.
  const markText = (m: TimelineMark) => (narrow && m.short ? m.short : m.label);
  const markY = (m: TimelineMark, i: number) => (i % 2 === 0 ? y(m.tempF) - 4 : y(m.tempF) + 13);
  const fixed: Box[] = marks.map((m, i) => textBox(PAD.l + 4, markY(m, i), markText(m), 12));
  const bandText = band ? (narrow && band.short ? band.short : band.label) : "";
  if (band) fixed.push(tagBox(width - PAD.r, y(band.fromF) + 9, bandText));
  // The NOW tag sits at the top of its line; with a carryover tail it sits higher, so a tail that
  // climbs to the top of the chart ends under it, not behind it.
  const nowTop = carryover ? 1 : PAD.t;
  const nowTagY = carryover ? 3 : PAD.t - 2;
  // Where the NOW tag ends up (PULLED), so nothing is placed where it will land.
  const pullX = result ? x(result.totalMinutes) : null;
  const pullRight = pullX !== null && pullX + 4 + tagWidth("PULLED") <= width - 2;
  if (pullX !== null) fixed.push(tagBox(pullX, nowTagY, "PULLED", true, pullRight));

  // The guess flag (time): its tag goes right of the pole when it fits, else left. The pole may run
  // through the caption in the bottom-right corner, so the caption steps left of it.
  const flagX = guess?.kind === "time" ? x(guess.minute) : null;
  const flagText = guess ? (narrow ? guess.short : guess.label) : "";
  const flagRight = flagX !== null && flagX + 4 + tagWidth(flagText) <= width - 2;
  if (flagX !== null) fixed.push(tagBox(flagX, base - 34, flagText, true, flagRight));
  const caption = width >= 560 ? "Internal °F · simplified model" : "Internal °F";
  const captionRight = width - PAD.r - 4;
  const captionEnd = flagX !== null && flagX < captionRight + 4 && flagX > captionRight - textWidth(caption) - 6 ? flagX - 8 : captionRight;
  fixed.push(textBox(captionEnd - textWidth(caption), base - 6, caption));

  // The guess tick (temp) starts where the tail ends, so a tail that lands on it runs into it. Its
  // label sits beside it until the cook is done; then the tail's label takes it as a last line.
  const tailOf = result ?? forecast ?? null;
  const tickX = guess?.kind === "temp" && tailOf ? x(tailOf.totalMinutes + TAIL_MIN) + 3 : null;
  const tickY = guess?.kind === "temp" ? y(guess.tempF) : 0;
  const tailShown = Boolean(carryover?.show && result);
  const tailLines = tailShown && carryover ? [...carryover.lines, ...(tickX !== null ? [flagText] : [])] : [];
  // Under the PULLED tag and above the corner caption, however many lines there are.
  const tailTop = result ? Math.max(nowTagY + 28, Math.min(y(result.finalCoreF) + 16, base - 18 - (tailLines.length - 1) * LINE)) : 0;
  const tailLabelX = result ? x(result.totalMinutes + TAIL_MIN) + (tickX !== null ? 20 : 4) : 0;
  tailLines.forEach((line, i) => fixed.push(textBox(tailLabelX, tailTop + i * LINE, line)));
  if (tickX !== null && !tailShown) fixed.push(textBox(tickX + 17, tickY + 4, flagText));

  const bounds: Box = { l: 2, t: 2, r: width - 2, b: base - 2 };
  const planShown = Boolean(forecast && !result);
  // Under the plan line, part-way along: the first spot clear of the labels above.
  const planSpots = forecast
    ? [0.55, 0.7, 0.4, 0.85, 0.25].map((f) => {
        const s = forecast.samples[Math.floor(forecast.samples.length * f)] ?? endOf(forecast);
        const at = { x: x(s.minute) + 22, y: y(s.coreF) + 26 };
        return { ...at, box: tagBox(at.x, at.y, "PLAN") };
      })
    : [];
  const planTag = firstClear(planSpots, bounds, fixed) ?? planSpots[0] ?? null;

  // "Last cook" goes by the end of the dotted line (under it, over it, on its near side) or under the
  // line further back. With no clear spot it is left off rather than printed across another label.
  const ghostLabel = ghost
    ? firstClear(
        (() => {
          const end = { x: x(endOf(ghost).minute), y: y(endOf(ghost).coreF) };
          const w = textWidth(GHOST_TEXT);
          const rightX = Math.min(end.x + 6, width - PAD.r - w);
          const under = [0.85, 0.7, 0.55, 0.4].map((f) => {
            const s = ghost.samples[Math.floor(ghost.samples.length * f)] ?? endOf(ghost);
            return { x: x(s.minute) + 10, y: y(s.coreF) + 20 };
          });
          return [
            { x: rightX, y: end.y + 14 },
            { x: rightX, y: end.y - 8 },
            { x: end.x - 8 - w, y: end.y - 10 },
            { x: end.x - 8 - w, y: end.y + 18 },
            ...under,
          ].map((at) => ({ ...at, box: textBox(at.x, at.y, GHOST_TEXT) }));
        })(),
        bounds,
        [
          ...fixed,
          ...(planShown && planTag ? [planTag.box] : []),
          // The pull line: a word must not straddle it.
          ...(pullX !== null ? [{ l: pullX - 3, t: PAD.t, r: pullX + 3, b: base }] : []),
        ],
        [points(ghost.samples), ...(result ? [points(result.samples)] : planShown && forecast ? [points(forecast.samples)] : [])],
      )
    : null;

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
            <Tag x={width - PAD.r} y={y(band.fromF) + 9} text={bandText} />
          </g>
        ) : null}
        {marks.map((m) => (
          <path key={m.label} d={`M${PAD.l} ${y(m.tempF)} H${width - PAD.r}`} stroke={INK} strokeWidth="1.5" strokeDasharray="3 5" />
        ))}
        <path d={`M${PAD.l} ${H - PAD.b} H${width - PAD.r}`} stroke={INK} strokeWidth="3" />
        {Array.from({ length: Math.floor(spanMin / tickEvery) + 1 }, (_, i) => i * tickEvery).map((m) => (
          <text key={m} x={Math.max(x(m), PAD.l + 14)} y={H - 6} textAnchor="middle" fontFamily={FONT} fontWeight="800" fontSize="12" fill={INK}>
            {baseTick === 60 ? `${m / 60}${m === 0 || m / 60 === hours ? " h" : ""}` : `${m}${m === 0 ? " min" : ""}`}
          </text>
        ))}

        {forecast && !result && planTag ? (
          <g>
            <path d={path(forecast.samples)} fill="none" stroke={INK} strokeWidth="4" strokeDasharray="10 8" />
            <Tag x={planTag.x} y={planTag.y} text="PLAN" />
          </g>
        ) : null}
        {ghost ? (
          <g>
            <path d={path(ghost.samples)} fill="none" stroke={INK} strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" />
            {ghostLabel ? (
              <text x={ghostLabel.x} y={ghostLabel.y} fontFamily={FONT} fontWeight="800" fontSize="11" fill={INK} {...HALO}>
                {GHOST_TEXT}
              </text>
            ) : null}
          </g>
        ) : null}
        {shown.length > 1 ? <path d={path(shown)} fill="none" stroke={INK} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" /> : null}
        {carryover?.show && result ? (
          <g>
            <path d={`M${x(result.totalMinutes)} ${y(result.pulledAtF)} Q${x(result.totalMinutes + 8)} ${y(result.finalCoreF)} ${x(result.totalMinutes + TAIL_MIN)} ${y(result.finalCoreF)}`} fill="none" stroke={INK} strokeWidth="4" strokeDasharray="2 6" strokeLinecap="round" />
            {/* Beside the end of the tail it describes, in the room CARRY_MIN keeps after the pull
                (below it: the NOW/PULLED tag owns the top). */}
            <text x={tailLabelX} y={tailTop} fontFamily={FONT} fontWeight="800" fontSize="11" fill={INK} {...HALO}>
              {tailLines.map((part, i) => (
                <tspan key={part} x={tailLabelX} dy={i ? LINE : 0}>
                  {part}
                </tspan>
              ))}
            </text>
          </g>
        ) : null}
        {/* Mark labels go on after the curves, on a paper patch: on a narrow chart the plan line and the
            curve climb straight through the top-left corner, and a halo alone left dashes between the
            letters. Top-left is where the curve is still cold and low; labels alternate sides of their
            line so close marks (165/175°F) never collide. */}
        {marks.map((m, i) => (
          <Label key={m.label} x={PAD.l + 4} y={markY(m, i)} text={markText(m)} size={12} />
        ))}
        {now ? (
          <g>
            <path d={`M${x(now.minute)} ${nowTop} V${H - PAD.b}`} stroke={INK} strokeWidth="3" />
            {/* Right of the line when it fits (the target labels are on the left), else left of it. */}
            <Tag x={x(now.minute)} y={nowTagY} text={finished ? "PULLED" : "NOW"} above right={x(now.minute) + 4 + tagWidth(finished ? "PULLED" : "NOW") <= width - 2} />
            <circle cx={x(now.minute)} cy={y(now.coreF)} r="8" fill={PIP_GREEN} stroke={INK} strokeWidth="4" />
          </g>
        ) : null}
        {flagX !== null ? (
          <g>
            {/* After the NOW line, so that line passes behind the tag instead of through its words. */}
            <path d={`M${flagX} ${base} V${base - 34}`} stroke={INK} strokeWidth="3" />
            <Tag x={flagX} y={base - 34} text={flagText} above right={flagRight} />
          </g>
        ) : null}
        {tickX !== null ? (
          <g>
            <path d={`M${tickX} ${tickY} h12`} stroke={INK} strokeWidth="4" />
            {/* On a patch too: a guess often lands within a few degrees of a target line. */}
            {tailShown ? null : <Label x={tickX + 17} y={tickY + 4} text={flagText} />}
          </g>
        ) : null}
        {/* Bottom-right: the curve ends top-right, so this corner stays empty. */}
        <text x={captionEnd} y={base - 6} textAnchor="end" fontFamily={FONT} fontWeight="700" fontSize="11" fill={INK} {...HALO}>
          {caption}
        </text>
      </svg>
      {guess ? <p className="sr-only">{guess.text}</p> : null}
    </div>
  );
}

/** Chart words on a patch of paper, so no line shows through or between the letters. */
function Label({ x, y, text, size = 11 }: { x: number; y: number; text: string; size?: number }) {
  const box = textBox(x, y, text, size);
  return (
    <g>
      <rect x={box.l - 3} y={box.t - 1} width={box.r - box.l + 4} height={box.b - box.t + 1} fill={PAPER} />
      <text x={x} y={y} fontFamily={FONT} fontWeight="800" fontSize={size} fill={INK} {...HALO}>
        {text}
      </text>
    </g>
  );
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
      <text x={left + w / 2} y={top + 14} textAnchor="middle" fontFamily={DISPLAY_FONT} fontSize="13" letterSpacing="1" fill={FLYER}>
        {text}
      </text>
    </g>
  );
}
