import { TERMS } from "@/content/basics";
import { basicsDone, markSeen, tabForKey } from "./basics-logic";

const ALL = TERMS.map((t) => t.id);

describe("basicsDone", () => {
  it("needs the guess and every term", () => {
    expect(basicsDone(undefined, ALL, ALL)).toBe(false);
    expect(basicsDone("minutes", ["pit", "internal", "stall"], ALL)).toBe(false);
    expect(basicsDone("hour-plus", ["carryover", "stall", "internal", "pit"], ALL)).toBe(true);
  });
});

describe("markSeen", () => {
  it("adds a term once and keeps the order", () => {
    expect(markSeen(["pit"], "stall")).toEqual(["pit", "stall"]);
    expect(markSeen(["pit", "stall"], "pit")).toEqual(["pit", "stall"]);
  });
});

describe("tabForKey", () => {
  it("moves with the arrow keys and wraps round", () => {
    expect(tabForKey("ArrowRight", 0, 4)).toBe(1);
    expect(tabForKey("ArrowDown", 3, 4)).toBe(0);
    expect(tabForKey("ArrowLeft", 0, 4)).toBe(3);
    expect(tabForKey("ArrowUp", 2, 4)).toBe(1);
  });
  it("jumps with Home and End, and leaves other keys alone", () => {
    expect(tabForKey("Home", 2, 4)).toBe(0);
    expect(tabForKey("End", 1, 4)).toBe(3);
    expect(tabForKey("Enter", 1, 4)).toBeNull();
    expect(tabForKey("Tab", 1, 4)).toBeNull();
  });
});
