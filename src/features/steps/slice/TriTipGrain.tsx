import type { SplitId } from "@/content/slice";

const SPLITS: Record<SplitId, number> = { a: 220, b: 360, c: 500 };

/** Top-down tri-tip: grain runs diagonally on the left, nearly vertical on the right, turning at the bend. */
export function TriTipGrain({ split, sliced, label }: { split: SplitId | null; sliced: "across" | null; label: string }) {
  return (
    <svg viewBox="0 0 640 320" role="img" aria-label={label} className="block h-auto w-full">
      <defs>
        <clipPath id="tt-shape">
          <path d="M40 210 C30 150 90 110 180 110 C260 110 310 140 360 130 C420 110 470 60 540 70 C610 80 620 170 580 220 C540 270 450 270 360 262 C260 256 160 280 90 270 C60 266 44 240 40 210 Z" />
        </clipPath>
      </defs>
      <path d="M40 210 C30 150 90 110 180 110 C260 110 310 140 360 130 C420 110 470 60 540 70 C610 80 620 170 580 220 C540 270 450 270 360 262 C260 256 160 280 90 270 C60 266 44 240 40 210 Z" fill="#FF8A3D" stroke="#151515" strokeWidth="6" />
      <g clipPath="url(#tt-shape)" stroke="#151515" strokeWidth="2.5" opacity=".7">
        {Array.from({ length: 14 }, (_, i) => (
          <path key={`l${i}`} d={`M${-40 + i * 30} 300 L${60 + i * 30} 90`} />
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <path key={`r${i}`} d={`M${370 + i * 26} 290 L${380 + i * 26} 40`} />
        ))}
      </g>
      {(Object.keys(SPLITS) as SplitId[]).map((id) => {
        const x = SPLITS[id];
        const chosen = split === id;
        return (
          <g key={id}>
            <path d={`M${x} 40 V300`} stroke="#151515" strokeWidth={chosen ? 7 : 3} strokeDasharray={chosen ? "0" : "10 8"} />
            <rect x={x - 16} y="6" width="32" height="30" fill={chosen ? "#151515" : "#F4F4F0"} stroke="#151515" strokeWidth="3" />
            <text x={x} y="29" textAnchor="middle" fontFamily="var(--font-anton)" fontSize="22" fill={chosen ? "#FF8A3D" : "#151515"}>
              {id.toUpperCase()}
            </text>
          </g>
        );
      })}
      {sliced ? (
        <g clipPath="url(#tt-shape)" stroke="#F4F4F0" strokeWidth="5" className="motion-safe:animate-[callout_500ms_var(--ease-paper)_1]">
          {Array.from({ length: 7 }, (_, i) => (
            <path key={`sl${i}`} d={`M${70 + i * 40} 120 L${150 + i * 40} 280`} />
          ))}
          {Array.from({ length: 5 }, (_, i) => (
            <path key={`sr${i}`} d={`M380 ${100 + i * 34} L620 ${92 + i * 34}`} />
          ))}
        </g>
      ) : null}
    </svg>
  );
}
