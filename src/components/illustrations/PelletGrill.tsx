import { MotionToggle } from "@/components/ui/MotionToggle";
import { Pip, type PipMood } from "./Pip";
import { Smoke } from "./Smoke";

export type GrillHighlight = "controller" | "pip" | null;

interface Props {
  /**
   * The meat on the grate, drawn in grill coordinates (see meats.tsx). null = an empty, preheating grate:
   * no meat means no probes in it, so Pip's wires stay coiled on the hopper and his readout shows "--".
   */
  meat: React.ReactNode | null;
  /** Temperature shown on the controller display. */
  pitF: number;
  /** Pip's LCD reading (the meat's internal temperature). */
  pipF: number;
  /** False when the guide is hidden: a plain probe instead of Pip's face. */
  pipFace?: boolean;
  pipMood?: PipMood;
  /** Bump when the learner gets something right, so Pip cheers (see Pip). */
  pipCheer?: number;
  smoking: boolean;
  highlight?: GrillHighlight;
  /** Accessible description of the whole scene. */
  label: string;
}

/**
 * A generic pellet grill in photocopy-toner line art, lid open. Not modelled on any real product.
 * ViewBox 880×600; the controller face sits at x 80–252, y 270–442 so an HTML control can overlay it.
 */
export function PelletGrill({
  meat,
  pitF,
  pipF,
  pipFace = true,
  pipMood = "neutral",
  pipCheer = 0,
  smoking,
  highlight,
  label,
}: Props) {
  return (
    <div className="relative">
      <svg viewBox="0 0 880 600" role="img" aria-label={label} className="block h-auto w-full">
        <defs>
          <pattern id="ht" width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.3" fill="#151515" />
          </pattern>
          <pattern id="ht2" width="5" height="5" patternUnits="userSpaceOnUse">
            <circle cx="2.5" cy="2.5" r="1.8" fill="#151515" />
          </pattern>
          <pattern id="hto" width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="3.5" cy="3.5" r="1.4" fill="#FF8A3D" />
          </pattern>
          <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <mask id="lowhalf">
            <rect x="0" y="360" width="880" height="90" fill="url(#fade)" />
          </mask>
        </defs>

        <Smoke active={smoking} />

        <ellipse cx="470" cy="578" rx="330" ry="14" fill="url(#ht)" />
        {/* back legs */}
        <path
          d="M334 436 L330 548M606 436 L612 552"
          stroke="#151515"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="330" cy="552" r="14" fill="url(#ht2)" stroke="#151515" strokeWidth="3" />
        {/* chimney */}
        <path
          d="M686 318 H704 V150 H728 V342 H686 Z"
          fill="url(#ht)"
          stroke="#151515"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <rect x="694" y="136" width="44" height="16" rx="3" fill="#151515" />
        {/* open lid, inside */}
        <path
          d="M262 302 C266 205 296 160 340 156 H600 C644 160 674 205 678 302 Z"
          fill="#151515"
        />
        <path
          d="M290 230 C300 190 320 172 350 170 H590 C620 172 640 190 650 230 C600 214 340 214 290 230 Z"
          fill="url(#hto)"
          opacity=".75"
        />
        <path
          d="M262 302 C266 205 296 160 340 156 H600 C644 160 674 205 678 302"
          fill="none"
          stroke="#151515"
          strokeWidth="8"
        />

        <Grate />
        {/* Meat goes on when the cook starts: it drops onto the grate once (off under reduced motion). */}
        {meat ? (
          <g className="motion-safe:animate-[meat-on_450ms_var(--ease-paper)_1]">{meat}</g>
        ) : null}

        {/* barrel */}
        <path
          d="M250 300 H690 V384 Q690 438 638 438 H302 Q250 438 250 384 Z"
          fill="#FF8A3D"
          stroke="#151515"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M253 360 H687 V384 Q687 435 638 435 H302 Q253 435 253 384 Z"
          fill="url(#ht2)"
          mask="url(#lowhalf)"
        />
        <path d="M246 302 H694" stroke="#151515" strokeWidth="10" strokeLinecap="round" />
        <path d="M302 312 V430M638 312 V430" stroke="#151515" strokeWidth="4" />
        <path d="M318 330 H360" stroke="#F4F4F0" strokeWidth="5" strokeLinecap="round" />
        {/* front legs, shelf, wheel */}
        <path
          d="M304 436 L292 556M636 436 L648 562"
          stroke="#151515"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path d="M298 500 H642" stroke="#151515" strokeWidth="7" />
        <circle cx="292" cy="558" r="19" fill="#151515" />
        <circle cx="292" cy="558" r="6" fill="#F4F4F0" />
        <rect x="634" y="560" width="30" height="9" rx="3" fill="#151515" />

        {/* hopper + controller */}
        <rect
          x="80"
          y="270"
          width="172"
          height="172"
          rx="6"
          fill="#FF8A3D"
          stroke="#151515"
          strokeWidth="6"
        />
        <rect x="226" y="276" width="22" height="162" fill="url(#ht2)" />
        <rect x="70" y="254" width="192" height="22" rx="5" fill="#151515" />
        <rect x="96" y="290" width="136" height="128" rx="9" fill="#151515" />
        <rect x="108" y="302" width="112" height="56" rx="4" fill="#F4F4F0" />
        <text
          x="114"
          y="315"
          fontFamily="var(--font-franklin)"
          fontWeight="800"
          fontSize="10"
          fill="#151515"
        >
          PIT
        </text>
        <text
          x="164"
          y="350"
          textAnchor="middle"
          fontFamily="var(--font-anton)"
          fontSize="32"
          fill="#151515"
        >
          {Math.round(pitF)}°F
        </text>
        <circle cx="164" cy="390" r="18" fill="none" stroke="#F4F4F0" strokeWidth="4" />
        <path d="M164 374 V384" stroke="#F4F4F0" strokeWidth="4" strokeLinecap="round" />

        {/* side shelf */}
        <path d="M736 360 H872" stroke="#151515" strokeWidth="12" strokeLinecap="round" />
        <path d="M760 366 L692 420" stroke="#151515" strokeWidth="7" strokeLinecap="round" />
        <SprayBottle />

        <Pip tempF={meat ? pipF : null} mood={pipMood} face={pipFace} cheer={pipCheer} />

        {highlight === "controller" ? <Callout x={58} y={240} w={216} h={222} /> : null}
        {highlight === "pip" ? <Callout x={96} y={142} w={146} h={130} /> : null}
      </svg>
      {/* The smoke's pause switch, in the picture's bottom-right corner like a background video's control. */}
      <MotionToggle className="absolute right-[1.5%] bottom-[3%]" />
    </div>
  );
}

/** A thick dashed ring that points the eye at one part of the drawing. */
function Callout({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="18"
      fill="none"
      stroke="#151515"
      strokeWidth="6"
      strokeDasharray="14 9"
      className="motion-safe:animate-[callout_600ms_var(--ease-paper)_1]"
    />
  );
}

/** A spritz bottle on the side shelf (ribs get spritzed); it also keeps the right side weighted. */
/**
 * A trigger spray bottle for spritzing the meat, standing on the side shelf: tall bottle, liquid inside,
 * sprayer head with the nozzle aimed at the grill, trigger below it, and a puff of mist.
 */
function SprayBottle() {
  return (
    <g stroke="#151515" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      {/* Mist from the nozzle, toward the grill. */}
      <g fill="#151515" stroke="none">
        <circle cx="786" cy="262" r="2.4" />
        <circle cx="779" cy="256" r="2" />
        <circle cx="777" cy="268" r="2" />
        <circle cx="770" cy="261" r="1.6" />
        <circle cx="769" cy="272" r="1.4" />
      </g>
      {/* Bottle: shoulders up to a narrow neck. */}
      <path
        d="M810 356 V312 Q810 300 820 296 V288 H836 V296 Q846 300 846 312 V356 Z"
        fill="#F4F4F0"
      />
      {/* Liquid, a third down, in halftone. */}
      <path d="M813 322 H843 V353 H813 Z" fill="url(#ht)" stroke="none" />
      <path d="M812 322 H844" strokeWidth="2.5" />
      {/* Sprayer head with the nozzle pointing left, and the trigger hanging under it. */}
      <path d="M814 288 V274 Q814 266 822 266 H842 Q848 266 848 274 V288 Z" fill="#151515" />
      <path d="M822 266 L798 262 V272 L814 276" fill="#151515" />
      <path d="M816 278 Q806 282 808 300" fill="none" strokeWidth="5" />
    </g>
  );
}

/**
 * The cooking grate in slight perspective, so meat reads as sitting on it (and an empty grate as empty).
 * Its bars run left to right, so they never read as bones on a rack of ribs.
 */
function Grate() {
  const rows = [
    { y: 238, x0: 300, x1: 640 },
    { y: 252, x0: 293, x1: 647 },
    { y: 266, x0: 286, x1: 654 },
    { y: 280, x0: 279, x1: 661 },
  ];
  return (
    <g stroke="#F4F4F0" strokeLinecap="round">
      {rows.map((r) => (
        <path key={r.y} d={`M${r.x0} ${r.y} H${r.x1}`} strokeWidth="1.6" />
      ))}
      <path d="M300 238 L272 296M640 238 L668 296" strokeWidth="2" />
      <path d="M270 297 H670" strokeWidth="4" />
    </g>
  );
}
