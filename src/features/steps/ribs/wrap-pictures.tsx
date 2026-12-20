// Small toner drawings for the wrap tiles (decorative; each tile's caption names it).

export function FoilPicture() {
  return (
    <svg viewBox="0 0 104 76" className="h-auto w-full">
      <defs>
        <pattern id="foil-ht" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.3" fill="#151515" />
        </pattern>
      </defs>
      <path d="M10 22 L40 8 L72 14 L96 30 L88 60 L54 70 L20 62 L6 42 Z" fill="url(#foil-ht)" stroke="#151515" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M24 30 L36 24M60 48 L74 44" stroke="#F4F4F0" strokeWidth="4" strokeLinecap="round" />
      <path d="M40 8 L46 38 L20 62M46 38 L88 60M46 38 L72 14" fill="none" stroke="#151515" strokeWidth="2" />
    </svg>
  );
}

export function PaperPicture() {
  return (
    <svg viewBox="0 0 104 76" className="h-auto w-full">
      <path d="M16 10 L90 18 L84 68 L10 60 Z" fill="#FF8A3D" stroke="#151515" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M60 14 L54 64" stroke="#151515" strokeWidth="2" strokeDasharray="5 4" />
      <path d="M84 68 L72 52 L86 54 Z" fill="#151515" />
    </svg>
  );
}

export function NoWrapPicture() {
  return (
    <svg viewBox="0 0 104 76" className="h-auto w-full">
      <rect x="10" y="22" width="84" height="34" rx="4" fill="none" stroke="#151515" strokeWidth="4" />
      <path d="M24 22 V56M38 22 V56M52 22 V56M66 22 V56M80 22 V56" stroke="#151515" strokeWidth="3" />
    </svg>
  );
}
