import { describe, expect, it } from "vitest";
import { type Box, crosses, firstClear, overlaps, textBox } from "./chart-layout";

const box = (l: number, t: number, r: number, b: number): Box => ({ l, t, r, b });
const bounds = box(0, 0, 300, 100);

describe("chart label placement", () => {
  it("boxes that only touch do not overlap", () => {
    expect(overlaps(box(0, 0, 10, 10), box(10, 0, 20, 10))).toBe(false);
    expect(overlaps(box(0, 0, 10, 10), box(9, 9, 20, 20))).toBe(true);
  });

  it("a curve crosses a box it runs through, with a margin for its stroke", () => {
    expect(crosses(box(10, 10, 50, 20), [{ x: 30, y: 22 }])).toBe(true);
    expect(crosses(box(10, 10, 50, 20), [{ x: 30, y: 40 }])).toBe(false);
  });

  it("takes the first candidate clear of labels, curves and the chart edge", () => {
    const candidates = [
      { id: "on a label", box: box(10, 10, 60, 22) },
      { id: "off the chart", box: box(280, 10, 330, 22) },
      { id: "on a curve", box: box(100, 40, 150, 52) },
      { id: "clear", box: box(100, 70, 150, 82) },
    ];
    const pick = firstClear(candidates, bounds, [box(40, 0, 90, 30)], [[{ x: 120, y: 45 }]]);
    expect(pick?.id).toBe("clear");
  });

  it("returns nothing when no candidate is clear", () => {
    const candidates = [
      { id: "a", box: box(10, 10, 60, 22) },
      { id: "b", box: box(20, 10, 70, 22) },
    ];
    expect(firstClear(candidates, bounds, [box(0, 0, 300, 100)])).toBeNull();
  });

  it("sizes a text box from its baseline", () => {
    const b = textBox(10, 50, "Last cook");
    expect(b.l).toBe(10);
    expect(b.t).toBeLessThan(50);
    expect(b.b).toBeGreaterThan(50);
    expect(b.r - b.l).toBeGreaterThan(40);
  });
});
