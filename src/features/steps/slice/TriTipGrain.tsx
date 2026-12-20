import { RIGHT_SPLIT, sliceText, type DirectionId, type SplitId } from "@/content/slice";
import { DISPLAY_FONT, FLYER, INK, PAPER } from "@/features/simulator/chart-theme";

const SPLITS: Record<SplitId, number> = { a: 220, b: 360, c: 500 };
const TURN = SPLITS[RIGHT_SPLIT];
const SHAPE =
  "M40 210 C30 150 90 110 180 110 C260 110 310 140 360 130 C420 110 470 60 540 70 C610 80 620 170 580 220 C540 270 450 270 360 262 C260 256 160 280 90 270 C60 266 44 240 40 210 Z";

interface Props {
  split: SplitId | null;
  /** How the two pieces are sliced, once the split is right. */
  cut: DirectionId | null;
  label: string;
}

/**
 * Top-down tri-tip. The grain leans to the right on the left part and stands upright on the right part,
 * and changes angle exactly at line B, so that is the one place where the lines differ on each side.
 * The chosen split is drawn as a cut; once it is the right one, the knife strokes show what slicing
 * across or along the grain does to the fibres.
 */
export function TriTipGrain({ split, cut, label }: Props) {
  const isSplit = split === RIGHT_SPLIT;
  return (
    <svg viewBox="0 0 640 330" role="img" aria-label={label} className="block h-auto w-full">
      <defs>
        <clipPath id="tt-shape">
          <path d={SHAPE} />
        </clipPath>
        <clipPath id="tt-left">
          <rect x="0" y="0" width={TURN} height="330" />
        </clipPath>
        <clipPath id="tt-right">
          <rect x={TURN} y="0" width={640 - TURN} height="330" />
        </clipPath>
      </defs>
      <path d={SHAPE} fill={FLYER} stroke={INK} strokeWidth="6" />

      {/* The grain: each set stops at the turn, so the change of angle is plain. */}
      <g clipPath="url(#tt-shape)" stroke={INK} strokeWidth="3" opacity=".75">
        <g clipPath="url(#tt-left)">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d={`M${-70 + i * 30} 300 L${30 + i * 30} 90`} />
          ))}
        </g>
        <g clipPath="url(#tt-right)">
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} d={`M${372 + i * 26} 300 V40`} />
          ))}
        </g>
      </g>

      {/* Knife strokes, in paper: over the lines (short fibres) or along them (long fibres). */}
      {isSplit && cut ? (
        <g clipPath="url(#tt-shape)" stroke={PAPER} strokeWidth="6" strokeLinecap="round" className="motion-safe:animate-[callout_500ms_var(--ease-paper)_1]">
          <g clipPath="url(#tt-left)">
            {cut === "across"
              ? Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-60 + i * 44} 100 L${150 + i * 44} 200 L${360 + i * 44} 300`} />)
              : Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-55 + i * 60} 300 L${45 + i * 60} 90`} />)}
          </g>
          <g clipPath="url(#tt-right)">
            {cut === "across"
              ? Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${TURN} ${84 + i * 34} H640`} />)
              : Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${385 + i * 52} 300 V40`} />)}
          </g>
        </g>
      ) : null}

      {(Object.keys(SPLITS) as SplitId[]).map((id) => {
        const x = SPLITS[id];
        const chosen = split === id;
        return (
          <g key={id}>
            {/* The chosen line is a cut: a paper gap with ink edges. The others stay dashed guides. */}
            {chosen ? (
              <>
                <path d={`M${x} 46 V286`} stroke={INK} strokeWidth="14" />
                <path d={`M${x} 46 V286`} stroke={PAPER} strokeWidth="8" />
              </>
            ) : (
              <path d={`M${x} 46 V286`} stroke={INK} strokeWidth="3" strokeDasharray="10 8" />
            )}
            <rect x={x - 17} y="8" width="34" height="32" fill={chosen ? INK : PAPER} stroke={INK} strokeWidth="3" />
            <text x={x} y="33" textAnchor="middle" fontFamily={DISPLAY_FONT} fontSize="24" fill={chosen ? FLYER : INK}>
              {id.toUpperCase()}
            </text>
          </g>
        );
      })}

      {/* What the slicing did, in words on the picture. */}
      {isSplit && cut ? (
        <g>
          <rect x="230" y="296" width="180" height="28" fill={INK} />
          <text x="320" y="317" textAnchor="middle" fontFamily={DISPLAY_FONT} fontSize="19" letterSpacing="1.5" fill={FLYER}>
            {sliceText.fibres[cut]}
          </text>
        </g>
      ) : null}
    </svg>
  );
}
