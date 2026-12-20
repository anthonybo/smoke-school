export function formatTemp(f: number): string {
  return `${Math.round(f)}°F`;
}

/** Screen-reader friendly: "250 degrees Fahrenheit". */
export function speakTemp(f: number): string {
  return `${Math.round(f)} degrees Fahrenheit`;
}

export function formatDuration(minutes: number): string {
  const m = Math.round(minutes);
  const h = Math.floor(m / 60);
  const rest = m % 60;
  if (h === 0) return `${rest} min`;
  if (rest === 0) return `${h} h`;
  return `${h} h ${rest} min`;
}
