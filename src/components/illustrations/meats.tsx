// Meat drawings in grill coordinates (the grate runs x 300–640, top of the barrel at y 300).

export type WrapState = "foil" | "paper" | null;

const INK = "#151515";
const PAPER = "#F4F4F0";
const FLYER = "#FF8A3D";

/**
 * A rack of baby backs seen from above on the grate: bone ridges run across the slab and the bone tips
 * poke out of the front edge. `progress` (0 raw → 1 done) darkens the bark with halftone, so the meat
 * itself shows the cook moving. `wrap` lays foil or butcher paper over it.
 */
export function RibsOnGrate({ wrap, progress }: { wrap: WrapState; progress: number }) {
  const bones = Array.from({ length: 7 }, (_, i) => ({ back: 362 + i * 34, front: 356 + i * 37 }));
  const slab = "M336 289 C330 266 338 246 356 240 L586 237 C604 241 610 264 605 289 Z";
  return (
    <g>
      {/* the slab's front face: its thickness */}
      <path d="M336 289 L605 289 L602 298 L339 298 Z" fill={INK} />
      <path d={slab} fill={FLYER} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      {/* bark: sparse dots raw, dense toner when smoked */}
      <path d={slab} fill="url(#ht2)" opacity={0.12 + 0.78 * Math.min(1, Math.max(0, progress))} />
      {/* bone ridges under the meat, front to back */}
      <g fill="none" strokeLinecap="round">
        {bones.map((b) => (
          <path key={b.back} d={`M${b.back} 244 Q${(b.back + b.front) / 2 + 4} 264 ${b.front} 284`} stroke={INK} strokeWidth="5" />
        ))}
      </g>
      {/* bone ends sticking out of the front edge */}
      {bones.map((b) => (
        <rect key={b.front} x={b.front - 5} y={286} width="10" height="16" rx="5" fill={PAPER} stroke={INK} strokeWidth="2.6" />
      ))}
      {wrap ? (
        <g className="motion-safe:animate-[callout_500ms_var(--ease-paper)_1]">
          <path
            d="M326 304 L328 252 L344 232 L596 229 L614 248 L614 304 Z"
            fill={wrap === "foil" ? PAPER : FLYER}
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {wrap === "foil" ? (
            <path d="M344 258 L372 244 L400 264 L436 242 L470 262 L506 240 L540 260 L580 244 M352 284 L390 270 L430 290 L470 272 L512 292 L556 274 L596 288" fill="none" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          ) : (
            <path d="M334 262 H606M334 284 H606M470 234 V302" stroke={INK} strokeWidth="2.2" strokeDasharray="8 7" />
          )}
        </g>
      ) : null}
    </g>
  );
}

/** Six party wings; skin is pale paper until it renders, then toner-dark and crisp. */
export function WingsOnGrate({ crisp }: { crisp: boolean }) {
  const skin = crisp ? "url(#ht2)" : "#F4F4F0";
  const pieces = [
    { x: 330, y: 266, r: -8, flat: false },
    { x: 384, y: 260, r: 6, flat: true },
    { x: 440, y: 266, r: -4, flat: false },
    { x: 494, y: 258, r: 8, flat: true },
    { x: 548, y: 266, r: -6, flat: false },
    { x: 592, y: 262, r: 4, flat: true },
  ];
  return (
    <g>
      {pieces.map((p) => (
        <g key={p.x} transform={`translate(${p.x} ${p.y}) rotate(${p.r})`}>
          {p.flat ? (
            <>
              <path d="M-22 -10 H22 Q30 0 22 12 H-22 Q-30 0 -22 -10 Z" fill="#FF8A3D" stroke="#151515" strokeWidth="4" />
              <path d="M-20 -6 H20 Q25 0 20 8 H-20 Q-25 0 -20 -6 Z" fill={skin} opacity={crisp ? 0.75 : 1} />
            </>
          ) : (
            <>
              <path d="M-24 -14 Q4 -22 14 -4 L26 4 Q30 12 22 14 L10 10 Q-14 22 -24 6 Z" fill="#FF8A3D" stroke="#151515" strokeWidth="4" />
              <path d="M-20 -10 Q2 -16 10 -2 L8 6 Q-12 16 -20 4 Z" fill={skin} opacity={crisp ? 0.75 : 1} />
            </>
          )}
        </g>
      ))}
    </g>
  );
}

/** A boomerang-shaped tri-tip; grill marks appear after the sear. */
export function TriTipOnGrate({ seared }: { seared: boolean }) {
  return (
    <g>
      <path
        d="M330 282 C326 256 360 244 410 250 C460 256 490 264 520 252 C552 240 598 244 604 268 C610 290 580 296 540 292 C480 288 440 296 380 296 C352 296 332 292 330 282 Z"
        fill="#FF8A3D"
        stroke="#151515"
        strokeWidth="5"
      />
      <path d="M344 284 C344 266 372 258 410 262 C456 268 492 276 524 264 C552 254 586 258 590 272 C560 282 520 280 470 284 C420 288 380 290 344 284 Z" fill="url(#ht)" opacity=".55" />
      {seared ? (
        <g stroke="#151515" strokeWidth="6" strokeLinecap="round" className="motion-safe:animate-[callout_400ms_var(--ease-paper)_1]">
          <path d="M370 262 L396 290M420 258 L446 290M470 262 L496 290M520 256 L546 288M566 254 L588 282" />
        </g>
      ) : null}
    </g>
  );
}
