"use client";

import { DISPLAY_FONT, FLYER, FONT, INK, PIP_GREEN } from "@/features/simulator/chart-theme";
import { useElementWidth } from "@/lib/a11y/use-element-width";
import { formatTemp } from "@/lib/sim/format";
import type { CookResult } from "@/lib/sim/types";

interface Props {
  result: CookResult;
  /** Dashed, like the big timeline's forecast: the lesson's plan, not a cook the learner ran. */
  plan: boolean;
  /** One time scale for all three charts, so their lengths compare. */
  axisMinutes: number;
  maxTempF: number;
}

const H = 104;
/** Room on the right for the temperature tag that ends the curve. */
const PAD = { l: 10, r: 68, t: 14, b: 24 };
const MIN_F = 30;

/**
 * A small cook curve in the big timeline's grammar (toner line, dashed plan, green end dot, toner tag).
 * Decorative to assistive tech: the row beside it states the same time and temperature as text.
 */
export function MiniCook({ result, plan, axisMinutes, maxTempF }: Props) {
  const [ref, width] = useElementWidth<HTMLDivElement>(480);
  const x = (m: number) => PAD.l + (m / axisMinutes) * (width - PAD.l - PAD.r);
  const y = (f: number) => PAD.t + (1 - (f - MIN_F) / (maxTempF - MIN_F)) * (H - PAD.t - PAD.b);
  const d = result.samples.map((s, i) => `${i ? "L" : "M"}${x(s.minute).toFixed(1)} ${y(s.coreF).toFixed(1)}`).join(" ");
  const endX = x(result.totalMinutes);
  const endY = y(result.pulledAtF);
  const hours = Math.round(axisMinutes / 60);
  const label = formatTemp(result.pulledAtF);
  const tagW = label.length * 9 + 14;

  return (
    <div ref={ref} className="w-full min-w-0">
      <svg height={H} viewBox={`0 0 ${width} ${H}`} aria-hidden="true" className="block w-full">
        <path d={`M${PAD.l} ${H - PAD.b} H${width - PAD.r}`} stroke={INK} strokeWidth="3" />
        {Array.from({ length: hours + 1 }, (_, h) => (
          <g key={h}>
            <path d={`M${x(h * 60)} ${H - PAD.b} v5`} stroke={INK} strokeWidth="2" />
            <text x={x(h * 60)} y={H - 4} textAnchor={h === 0 ? "start" : "middle"} fontFamily={FONT} fontWeight="800" fontSize="12" fill={INK}>
              {h === 0 || h === hours ? `${h} h` : h}
            </text>
          </g>
        ))}
        {/* The temperature that ended the cook, as the line the curve climbs to. */}
        <path d={`M${PAD.l} ${endY} H${endX}`} stroke={INK} strokeWidth="1.5" strokeDasharray="3 5" />
        <path d={d} fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" strokeLinecap={plan ? "butt" : "round"} strokeDasharray={plan ? "10 7" : undefined} />
        <path d={`M${endX} ${endY} V${H - PAD.b}`} stroke={INK} strokeWidth="3" />
        <circle cx={endX} cy={endY} r="7" fill={PIP_GREEN} stroke={INK} strokeWidth="4" />
        <rect x={endX + 13} y={endY - 10} width={tagW} height="20" fill={INK} />
        <text x={endX + 13 + tagW / 2} y={endY + 5} textAnchor="middle" fontFamily={DISPLAY_FONT} fontSize="14" letterSpacing="1" fill={FLYER}>
          {label}
        </text>
      </svg>
    </div>
  );
}
