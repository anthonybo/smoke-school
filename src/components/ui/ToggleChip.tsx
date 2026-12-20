"use client";

interface Props {
  label: string;
  pressed: boolean;
  onToggle: () => void;
  /** Drawn icon for the off and on states (decorative; the label and aria-pressed carry the meaning). */
  icon: { off: React.ReactNode; on: React.ReactNode };
  className?: string;
}

/**
 * A paper tag that toggles: ink border and ink text when off, inverted to ink with orange text when on
 * (the flyer's "chosen" look). The label never changes; the state is aria-pressed, so it is announced
 * once as "Hide guide, toggle button, pressed".
 */
export function ToggleChip({ label, pressed, onToggle, icon, className = "" }: Props) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onToggle}
      className={[
        "border-ink inline-flex min-h-8 items-center gap-1.5 border-2 px-2.5 text-xs font-extrabold uppercase tracking-wide",
        "transition-colors duration-150",
        pressed ? "bg-ink text-flyer" : "bg-paper text-ink",
        className,
      ].join(" ")}
    >
      <span aria-hidden="true" className="grid size-3.5 place-items-center">
        {pressed ? icon.on : icon.off}
      </span>
      {label}
    </button>
  );
}

export function PauseGlyph() {
  return (
    <svg viewBox="0 0 14 14" className="size-3.5">
      <rect x="2.5" y="2" width="3.2" height="10" fill="currentColor" />
      <rect x="8.3" y="2" width="3.2" height="10" fill="currentColor" />
    </svg>
  );
}

export function PlayGlyph() {
  return (
    <svg viewBox="0 0 14 14" className="size-3.5">
      <path d="M3.5 2 L12 7 L3.5 12 Z" fill="currentColor" />
    </svg>
  );
}

export function EyeGlyph({ closed }: { closed?: boolean }) {
  return (
    <svg viewBox="0 0 14 14" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M1.5 7 Q7 1.5 12.5 7 Q7 12.5 1.5 7 Z" />
      {closed ? <path d="M2 12 L12 2" /> : <circle cx="7" cy="7" r="1.8" fill="currentColor" stroke="none" />}
    </svg>
  );
}
