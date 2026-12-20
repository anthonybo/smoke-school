import { initialTutorialState, tutorialReducer } from "./tutorial-reducer";

describe("tutorialReducer", () => {
  it("completes steps once, in lesson order", () => {
    let s = tutorialReducer(initialTutorialState, { type: "complete", step: "ribs" });
    s = tutorialReducer(s, { type: "complete", step: "basics" });
    s = tutorialReducer(s, { type: "complete", step: "ribs" });
    expect(s.completed).toEqual(["basics", "ribs"]);
  });

  it("merges loaded progress with anything finished before it loaded", () => {
    const early = tutorialReducer(initialTutorialState, { type: "complete", step: "wings" });
    const s = tutorialReducer(early, { type: "loaded", completed: ["basics"] });
    expect(s).toEqual({ completed: ["basics", "wings"], notes: {}, loaded: true });
  });

  it("reset clears completion", () => {
    const s = tutorialReducer({ completed: ["basics"], notes: { triTip: 112 }, loaded: true }, { type: "reset" });
    expect(s.completed).toEqual([]);
    expect(s.notes).toEqual({});
  });
});

describe("notes", () => {
  it("merges a note and keeps the rest", () => {
    const a = tutorialReducer({ ...initialTutorialState, loaded: true }, { type: "note", patch: { opening: "minutes" } });
    const b = tutorialReducer(a, { type: "note", patch: { triTip: 125 } });
    expect(b.notes).toEqual({ opening: "minutes", triTip: 125 });
  });

  it("keeps a note made before saved progress loaded", () => {
    const early = tutorialReducer(initialTutorialState, { type: "note", patch: { opening: "hour-plus" } });
    const s = tutorialReducer(early, { type: "loaded", completed: [], notes: { opening: "minutes", triTip: 112 } });
    expect(s.notes).toEqual({ opening: "hour-plus", triTip: 112 });
  });
});
