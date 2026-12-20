import { BASICS_GRILL, LOW_AND_SLOW_F, figureText, type TermId } from "@/content/basics";

const INK = "#151515";
const ANTON = "var(--font-anton)";
const FRANKLIN = "var(--font-franklin)";

/** Where a pit temperature sits on the pit figure's ruler (200–300°F across the drawing). */
function pitX(tempF: number): number {
  return 20 + (tempF - 200) * 2.6;
}

/**
 * One small toner drawing per term, all on the same baseline: the low-and-slow band on a pit ruler, the
 * inside of the meat climbing to "done", the stall (a flat stretch) and carryover (rising after the pull).
 * Decorative: each repeats what the sentence beside it says.
 */
export function MiniCurve({ kind }: { kind: TermId }) {
  return (
    <svg viewBox="0 0 300 100" aria-hidden="true" className="block h-auto w-full max-w-sm">
      {kind === "pit" ? <PitRuler /> : null}
      {kind === "internal" ? (
        <>
          <path d="M10 80 H290" stroke={INK} strokeWidth="3" />
          <path d="M10 22 H290" stroke={INK} strokeWidth="3" strokeDasharray="9 7" />
          <text x="12" y="15" fontFamily={ANTON} fontSize="14" letterSpacing="2" fill={INK}>{figureText.done}</text>
          <path d="M12 76 C70 40 160 26 276 22" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <circle cx="278" cy="22" r="7" fill={INK} />
          <text x="286" y="64" textAnchor="end" fontFamily={FRANKLIN} fontWeight="800" fontSize="13" fill={INK}>{figureText.inside}</text>
        </>
      ) : null}
      {kind === "stall" ? (
        <>
          <path d="M10 80 H290" stroke={INK} strokeWidth="3" />
          <rect x="110" y="8" width="90" height="70" fill={INK} opacity=".12" />
          <text x="155" y="70" textAnchor="middle" fontFamily={ANTON} fontSize="14" letterSpacing="2" fill={INK}>{figureText.stall}</text>
          <path d="M12 76 C60 50 90 40 110 38 C140 36 170 37 200 35 C230 30 260 18 288 12" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        </>
      ) : null}
      {kind === "carryover" ? (
        <>
          <path d="M10 80 H290" stroke={INK} strokeWidth="3" />
          <path d="M12 76 C80 60 150 48 200 42" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <path d="M200 42 C225 30 250 22 288 20" fill="none" stroke={INK} strokeWidth="5" strokeDasharray="2 9" strokeLinecap="round" />
          <path d="M200 10 V80" stroke={INK} strokeWidth="2" />
          <text x="194" y="22" textAnchor="end" fontFamily={FRANKLIN} fontWeight="800" fontSize="13" fill={INK}>{figureText.pull}</text>
          <text x="286" y="62" textAnchor="end" fontFamily={FRANKLIN} fontWeight="800" fontSize="13" fill={INK}>{figureText.carryover}</text>
        </>
      ) : null}
    </svg>
  );
}

function PitRuler() {
  const [low, high] = LOW_AND_SLOW_F;
  const set = BASICS_GRILL.pitF;
  const ticks = [200, 225, 250, 275, 300];
  return (
    <>
      <rect x={pitX(low)} y="8" width={pitX(high) - pitX(low)} height="62" fill={INK} opacity=".12" />
      <text x={pitX((low + high) / 2)} y="28" textAnchor="middle" fontFamily={ANTON} fontSize="14" letterSpacing="2" fill={INK}>
        {figureText.lowAndSlow}
      </text>
      <path d="M10 70 H290" stroke={INK} strokeWidth="3" />
      {ticks.map((t) => (
        <path key={t} d={`M${pitX(t)} 62 V70`} stroke={INK} strokeWidth="3" />
      ))}
      {/* The controller's setting: a needle on the ruler. */}
      <path d={`M${pitX(set) - 9} 40 H${pitX(set) + 9} L${pitX(set)} 62 Z`} fill={INK} />
      {[low, set, high].map((t) => (
        <text key={t} x={pitX(t)} y="90" textAnchor="middle" fontFamily={FRANKLIN} fontWeight="800" fontSize="13" fill={INK}>
          {t}°F
        </text>
      ))}
    </>
  );
}
