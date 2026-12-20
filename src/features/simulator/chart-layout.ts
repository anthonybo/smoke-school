// Label placement for the cook chart: labels are boxes, and a movable label takes the first of its
// candidate spots that touches no other label and no curve. Widths are estimates (SVG text can't be
// measured before it is drawn), kept a little generous.

export interface Box {
  l: number;
  t: number;
  r: number;
  b: number;
}

export interface Point {
  x: number;
  y: number;
}

/** Estimated width of chart text in Libre Franklin 700–800. */
export function textWidth(text: string, fontSize = 11): number {
  return text.length * fontSize * 0.62;
}

/** The box of one line of chart text that starts at `x` on baseline `y`. */
export function textBox(x: number, y: number, text: string, fontSize = 11): Box {
  return { l: x, t: y - fontSize, r: x + textWidth(text, fontSize), b: y + 3 };
}

export function overlaps(a: Box, b: Box): boolean {
  return a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
}

/** True when a drawn curve (its points, with half its stroke as margin) runs through the box. */
export function crosses(box: Box, curve: Point[], margin = 3): boolean {
  return curve.some((p) => p.x > box.l - margin && p.x < box.r + margin && p.y > box.t - margin && p.y < box.b + margin);
}

/** The first candidate that stays inside `bounds` and clear of every obstacle and curve, if any. */
export function firstClear<T extends { box: Box }>(candidates: T[], bounds: Box, obstacles: Box[], curves: Point[][] = []): T | null {
  const inside = (b: Box) => b.l >= bounds.l && b.r <= bounds.r && b.t >= bounds.t && b.b <= bounds.b;
  return (
    candidates.find((c) => inside(c.box) && !obstacles.some((o) => overlaps(c.box, o)) && !curves.some((k) => crosses(c.box, k))) ??
    null
  );
}
