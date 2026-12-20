// Eight thin toner curls leave the chimney mouth one after another and rise: drifting up, swaying
// sideways, spreading and fading (keyframes `smoke-rise` in globals.css). Staggered delays keep a
// steady, faint column rather than pulses. Loops, so the round "Pause smoke" button in the grill's corner can stop it
// (WCAG 2.2.2); under reduced motion it is drawn still, at rest positions, and never moves.

const CURL = "M0 0 C-11 -12 11 -24 0 -36 C-11 -48 10 -60 0 -72";

/** Rest position (used when still), sway direction and stagger for each curl. */
const WISPS = [
  { x: -4, y: -6, sway: 18, delay: 0 },
  { x: 10, y: -32, sway: -22, delay: 0.825 },
  { x: -14, y: -58, sway: 26, delay: 1.65 },
  { x: 12, y: -84, sway: -18, delay: 2.475 },
  { x: -8, y: -110, sway: 24, delay: 3.3 },
  { x: 16, y: -134, sway: -26, delay: 4.125 },
  { x: -12, y: -158, sway: 20, delay: 4.95 },
  { x: 6, y: -182, sway: -24, delay: 5.775 },
];

const IDLE_SECONDS = 6.6;
const COOK_SECONDS = 3.3;

export function Smoke({ active }: { active: boolean }) {
  const cycle = active ? COOK_SECONDS : IDLE_SECONDS;
  return (
    // The chimney mouth is at about (716, 132) in grill coordinates.
    <g transform="translate(716 128)" fill="none" stroke="#151515" strokeLinecap="round" strokeLinejoin="round">
      {WISPS.map((w, i) => (
        <path
          key={i}
          d={CURL}
          className="smoke-wisp"
          strokeWidth={active ? 5 : 3.5}
          style={
            {
              transform: `translate(${w.x}px, ${w.y}px)`,
              opacity: active ? 0.85 : 0.5,
              "--sway": `${w.sway}px`,
              "--peak": active ? 0.9 : 0.7,
              animationDuration: `${cycle}s`,
              // Negative delays start each curl mid-rise, so the column is already full on load.
              animationDelay: `${-(w.delay / IDLE_SECONDS) * cycle}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </g>
  );
}
