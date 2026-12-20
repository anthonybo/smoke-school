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
    expect(s).toEqual({ completed: ["basics", "wings"], loaded: true });
  });

  it("reset clears completion", () => {
    const s = tutorialReducer({ completed: ["basics"], loaded: true }, { type: "reset" });
    expect(s.completed).toEqual([]);
  });
});
