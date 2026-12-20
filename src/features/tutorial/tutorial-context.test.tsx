import { act, render, screen, waitFor } from "@testing-library/react";
import { STORAGE_KEY } from "@/lib/progress/local-store";
import { TutorialProvider, useTutorial } from "./tutorial-context";

// The provider prefetches every step through the App Router; there is no router in jsdom.
const prefetch = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ prefetch }) }));

function Probe() {
  const { complete, visit, reset, completed, generation, announce } = useTutorial();
  return (
    <div>
      <button onClick={() => complete("ribs")}>complete ribs</button>
      <button onClick={() => visit("check")}>visit check</button>
      <button onClick={reset}>reset</button>
      <button onClick={() => announce("Cook finished.")}>announce</button>
      <p data-testid="state">{`${completed.join(",")}|${generation}`}</p>
    </div>
  );
}

const saved = () => JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");

describe("TutorialProvider", () => {
  beforeEach(() => localStorage.clear());

  it("saves completion and the last step visited", async () => {
    render(<TutorialProvider><Probe /></TutorialProvider>);
    await waitFor(() => expect(saved()).not.toBeNull());
    act(() => screen.getByText("visit check").click());
    act(() => screen.getByText("complete ribs").click());
    await waitFor(() => expect(saved()).toMatchObject({ lastStep: "check", completed: ["ribs"] }));
  });

  it("reset leaves nothing to resume and remounts the steps", async () => {
    render(<TutorialProvider><Probe /></TutorialProvider>);
    await waitFor(() => expect(saved()).not.toBeNull());
    act(() => screen.getByText("visit check").click());
    act(() => screen.getByText("complete ribs").click());
    await waitFor(() => expect(saved()?.completed).toEqual(["ribs"]));
    act(() => screen.getByText("reset").click());
    // Regression: the persist effect used to write lastStep "check" straight back after a reset.
    await waitFor(() => expect(saved()).toMatchObject({ lastStep: "basics", completed: [] }));
    expect(screen.getByTestId("state")).toHaveTextContent("|1");
  });

  it("announces through one always-present status region", async () => {
    vi.useFakeTimers();
    render(<TutorialProvider><Probe /></TutorialProvider>);
    const status = screen.getByRole("status");
    act(() => screen.getByText("announce").click());
    act(() => vi.advanceTimersByTime(100));
    expect(status).toHaveTextContent("Cook finished.");
    expect(screen.getAllByRole("status")).toHaveLength(1);
    vi.useRealTimers();
  });

  it("prefetches every step, so moving between them never waits on the network", () => {
    render(<TutorialProvider><Probe /></TutorialProvider>);
    expect(prefetch.mock.calls.map((c) => c[0])).toEqual(
      expect.arrayContaining(["/learn/basics", "/learn/wings", "/learn/ribs", "/learn/tri-tip", "/learn/slice", "/learn/check"]),
    );
  });
});
