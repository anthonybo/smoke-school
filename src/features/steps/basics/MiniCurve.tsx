/** Tiny curves that show the stall (a flat stretch) and carryover (rising after the pull). Decorative. */
export function MiniCurve({ kind }: { kind: "stall" | "carryover" }) {
  return (
    <svg viewBox="0 0 300 90" aria-hidden="true" className="mt-2 h-auto w-full max-w-sm">
      <path d="M10 80 H290" stroke="#151515" strokeWidth="3" />
      {kind === "stall" ? (
        <>
          <rect x="110" y="8" width="90" height="70" fill="#151515" opacity=".12" />
          <text x="155" y="74" textAnchor="middle" fontFamily="var(--font-anton)" fontSize="14" letterSpacing="2" fill="#151515">STALL</text>
          <path d="M12 76 C60 50 90 40 110 38 C140 36 170 37 200 35 C230 30 260 18 288 12" fill="none" stroke="#151515" strokeWidth="5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M12 76 C80 60 150 48 200 42" fill="none" stroke="#151515" strokeWidth="5" strokeLinecap="round" />
          <path d="M200 42 C225 30 250 22 288 20" fill="none" stroke="#151515" strokeWidth="5" strokeDasharray="2 9" strokeLinecap="round" />
          <path d="M200 10 V80" stroke="#151515" strokeWidth="2" />
          <text x="196" y="22" textAnchor="end" fontFamily="var(--font-franklin)" fontWeight="800" fontSize="13" fill="#151515">Pull</text>
          <text x="286" y="40" textAnchor="end" fontFamily="var(--font-franklin)" fontWeight="800" fontSize="13" fill="#151515">+ carryover</text>
        </>
      )}
    </svg>
  );
}
