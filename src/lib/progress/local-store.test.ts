import { LocalProgressStore, STORAGE_KEY } from "./local-store";
import { PROGRESS_VERSION, type Progress } from "./types";

const sample: Progress = {
  version: PROGRESS_VERSION,
  lastStep: "ribs",
  completed: ["basics", "wings"],
  notes: { opening: "hour-plus", wings: ["low"], ribs: { pitF: 250, wrap: "foil" }, triTip: 112 },
  updatedAt: "2026-12-18T00:00:00.000Z",
};

describe("LocalProgressStore", () => {
  beforeEach(() => localStorage.clear());

  it("saves and restores progress", async () => {
    const store = new LocalProgressStore(localStorage);
    await store.save(sample);
    expect(await store.load()).toEqual(sample);
  });

  it("discards a different schema version instead of half-loading it", async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...sample, version: 0 }));
    const store = new LocalProgressStore(localStorage);
    expect(await store.load()).toBeNull();
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it("drops malformed notes but keeps the progress", async () => {
    const bad = { opening: "never", wings: ["low", "boiled"], ribs: { pitF: "hot", wrap: "foil" }, triTip: "112" };
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...sample, notes: bad }));
    const loaded = await new LocalProgressStore(localStorage).load();
    expect(loaded?.completed).toEqual(sample.completed);
    expect(loaded?.notes).toEqual({ wings: ["low"] });
  });

  it("discards unknown step ids and corrupt JSON", async () => {
    const store = new LocalProgressStore(localStorage);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...sample, completed: ["brisket"] }));
    expect(await store.load()).toBeNull();
    localStorage.setItem(STORAGE_KEY, "{not json");
    expect(await store.load()).toBeNull();
  });

  it("clear removes saved progress", async () => {
    const store = new LocalProgressStore(localStorage);
    await store.save(sample);
    await store.clear();
    expect(await store.load()).toBeNull();
  });
});
