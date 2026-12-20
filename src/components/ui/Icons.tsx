/** Drawn icons in one toner stroke weight. Always decorative: the text beside them carries the meaning. */
export function TickIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className}>
      <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowIcon({ dir, className = "size-5" }: { dir: "left" | "right" | "up"; className?: string }) {
  const rotate = dir === "left" ? 180 : dir === "up" ? -90 : 0;
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} style={{ rotate: `${rotate}deg` }}>
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PlayIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className}>
      <path d="M5 3.5v13l11-6.5z" fill="currentColor" />
    </svg>
  );
}
