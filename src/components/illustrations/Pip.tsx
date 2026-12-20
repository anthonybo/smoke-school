export type PipMood = "neutral" | "happy" | "worried";

const INK = "#151515";
const PAPER = "#F4F4F0";

/**
 * Pip, the guide: a wired probe thermometer with a face. He stands on the pellet hopper lid, where a cook
 * keeps the thermometer unit; his two probe wires plug into his side, sag over the grill's front lip and
 * rise into the meat, like a real multi-probe thermometer. His LCD face shows how he feels
 * and his belly label shows the internal temperature. Decorative: the grill's label describes him.
 *
 * Drawn in grill coordinates at 1.15x; his body's top-left sits at (118, 158), standing on the hopper lid.
 * `face: false` (the "Hide guide" setting) draws a plain probe readout and keeps the number.
 * Motion is one-shot: two blinks on arrival, a hop each time his mood changes, and a cheer (a double
 * jump, both arms up, a burst of marks) when the learner gets something right. Off under reduced motion.
 * In the stall he sweats, the same thing the meat is doing.
 */
/** `tempF: null` = no meat on the grill yet: probes coiled on the hopper, readout "--". */
interface PipProps {
  tempF: number | null;
  mood: PipMood;
  face?: boolean;
  /**
   * Bump it when the learner gets something right: Pip jumps with both arms up and a burst of toner
   * marks, once. 0 means no cheer. Under reduced motion he just stands with his arms up.
   */
  cheer?: number;
}

export function Pip({ tempF, mood, face = true, cheer = 0 }: PipProps) {
  return (
    <g>
      {tempF === null ? <CoiledProbes /> : <Probes />}
      <g data-testid="pip" transform="translate(118 158) scale(1.15)">
        <PipBody tempF={tempF} mood={mood} face={face} cheer={cheer} />
      </g>
    </g>
  );
}

/**
 * Pip on his own, for the steps with no grill on screen (slicing, the last step): he looks over the top
 * of his speech bubble. Decorative: the bubble carries his words.
 */
export function PipAvatar({ mood, cheer = 0, className }: { mood: PipMood; cheer?: number; className?: string }) {
  return (
    <svg viewBox="-34 -28 152 118" aria-hidden="true" data-testid="pip-avatar" data-cheer={cheer} className={className}>
      <PipBody tempF={null} mood={mood} face cheer={cheer} plain />
    </svg>
  );
}

/** Pip's body at its own origin (84 by 85 units). `plain`: no probe plugs, no reading, for the avatar. */
function PipBody({ tempF, mood, face = true, cheer = 0, plain = false }: PipProps & { plain?: boolean }) {
  const cheering = cheer > 0 && mood === "happy" && face;
  return (
    <g>
      {cheering ? (
        // Toner marks flying off him. Invisible unless animating, so reduced motion shows none.
        <g key={`burst-${cheer}`} stroke={INK} strokeWidth="4" strokeLinecap="round" className="opacity-0 motion-safe:animate-[pip-burst_800ms_ease-out_1]">
          <path d="M-12 10 L-24 4M-14 28 L-28 28M96 10 L108 4M98 28 L112 28M10 -8 L4 -20M74 -8 L80 -20M42 -10 V-22" />
        </g>
      ) : null}
      <g key={`${mood}-${cheer}`} className={cheering ? "motion-safe:animate-[pip-cheer_900ms_var(--ease-paper)_1]" : "motion-safe:animate-[pip-hop_520ms_var(--ease-paper)_1]"}>
        {/* stand foot on the hopper lid */}
        <rect x="10" y="78" width="64" height="7" rx="3" fill={INK} />
        {/* probe plugs in his right side */}
        {plain ? null : (
          <>
            <rect x="80" y="38" width="12" height="8" rx="2" fill={INK} />
            <rect x="80" y="52" width="12" height="8" rx="2" fill={INK} />
          </>
        )}
        {face ? <Arms mood={mood} cheering={cheering} /> : null}
        {/* body: a rounded thermometer unit */}
        <rect x="0" y="0" width="84" height="80" rx="16" fill="#FF8A3D" stroke={INK} strokeWidth="5" />
        {plain ? null : <path d="M70 12 Q80 24 78 46 Q72 34 70 12 Z" fill="url(#ht2)" />}
        {/* LCD */}
        <rect x="12" y="8" width="60" height="38" rx="8" fill="#2FB673" stroke={INK} strokeWidth="4" />
        {face ? (
          <Face mood={mood} />
        ) : (
          <text x="42" y="34" textAnchor="middle" fontFamily="var(--font-franklin)" fontWeight="800" fontSize="11" fill={INK}>
            PROBE
          </text>
        )}
        {/* belly label: the internal temperature */}
        <rect x="14" y="49" width="56" height="19" rx="3" fill={PAPER} stroke={INK} strokeWidth="2.5" />
        {plain ? null : (
          <text x="42" y="64.5" textAnchor="middle" fontFamily="var(--font-anton)" fontSize="15" fill={INK}>
            {tempF === null ? "--°F" : `${Math.round(tempF)}°F`}
          </text>
        )}
        {/* the unit's buttons */}
        <g fill={INK}>
          <circle cx="24" cy="73" r="2.2" />
          <circle cx="36" cy="73" r="2.2" />
          <circle cx="48" cy="73" r="2.2" />
          <circle cx="60" cy="73" r="2.2" />
        </g>
      </g>
    </g>
  );
}

function Face({ mood }: { mood: PipMood }) {
  const mouth =
    mood === "happy" ? "M32 34 Q42 45 52 34" : mood === "worried" ? "M34 40 Q42 35 50 40" : "M34 36 Q42 42 50 36";
  return (
    <g>
      <g className="motion-safe:animate-[pip-blink_3.4s_ease-in-out_1]">
        <ellipse cx="31" cy="24" rx="5" ry="6" fill={INK} />
        <ellipse cx="53" cy="24" rx="5" ry="6" fill={INK} />
        <circle cx="32.8" cy="21.6" r="1.7" fill={PAPER} />
        <circle cx="54.8" cy="21.6" r="1.7" fill={PAPER} />
      </g>
      {/* cheeks: a few toner dots, not a colour */}
      <g fill={INK} opacity=".55">
        <circle cx="21" cy="34" r="1.3" />
        <circle cx="24.5" cy="35.5" r="1.3" />
        <circle cx="60" cy="35.5" r="1.3" />
        <circle cx="63.5" cy="34" r="1.3" />
      </g>
      <path d={mouth} fill={mood === "happy" ? INK : "none"} stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {mood === "worried" ? (
        <g>
          <path d="M23 18 L33 13M61 18 L51 13" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          {/* a sweat drop: Pip sweats in the stall, like the meat */}
          <path d="M80 2 Q86 12 80 16 Q74 12 80 2 Z" fill={PAPER} stroke={INK} strokeWidth="2.5" />
        </g>
      ) : null}
    </g>
  );
}

function Arms({ mood, cheering }: { mood: PipMood; cheering: boolean }) {
  const right = mood === "happy" ? "M82 38 Q96 30 100 14" : "M82 44 Q94 50 96 60";
  // Both arms up when he cheers; otherwise the left one hangs.
  const left = cheering ? "M2 38 Q-12 30 -16 14" : "M2 44 Q-10 50 -12 60";
  // Paper with an ink outline, like the cable, so the arms show against the black lid.
  return (
    <g fill="none" strokeLinecap="round">
      {[INK, PAPER].map((c) => (
        <g key={c} stroke={c} strokeWidth={c === INK ? 7 : 3}>
          <path d={left} />
          <path d={right} />
        </g>
      ))}
    </g>
  );
}

/** Before the meat is on: the two probe wires coiled on the hopper lid beside Pip, needles tucked in. */
function CoiledProbes() {
  const coil = "M224 205 C238 206 240 222 232 232 C222 244 206 238 210 226 C214 214 236 214 244 226 C252 238 244 250 230 250";
  return (
    <g fill="none" strokeLinecap="round">
      <path d={coil} stroke={INK} strokeWidth="6" />
      <path d={coil} stroke={PAPER} strokeWidth="2.2" />
      <path d="M224 221 C234 224 250 230 252 244" stroke={INK} strokeWidth="6" />
      <path d="M224 221 C234 224 250 230 252 244" stroke={PAPER} strokeWidth="2.2" />
    </g>
  );
}

/**
 * Two probe wires from the plugs in Pip's side. They sag with gravity down past the hopper, run over the
 * grill's front lip and rise into the meat, each ending in a needle.
 */
function Probes() {
  const wires = [
    { d: "M224 205 C240 207 246 250 254 286 C262 312 330 306 360 290 C372 282 378 264 380 250", needle: "M380 248 L383 274" },
    { d: "M224 221 C238 225 242 262 252 292 C264 322 420 314 480 294 C500 286 510 264 512 248", needle: "M512 246 L514 272" },
  ];
  return (
    <g fill="none" strokeLinecap="round" className="motion-safe:animate-[meat-on_450ms_var(--ease-paper)_1]">
      {/* Paper wire with an ink outline, so it reads on the black lid and the orange flyer. */}
      {wires.map((w) => (
        <g key={w.d}>
          <path d={w.d} stroke={INK} strokeWidth="6" />
          <path d={w.d} stroke={PAPER} strokeWidth="2.2" />
          <path d={w.needle} stroke={INK} strokeWidth="5" />
          <path d={w.needle} stroke={PAPER} strokeWidth="1.6" />
        </g>
      ))}
    </g>
  );
}
