import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { OPENING_OPTIONS, TERMS, basicsText } from "@/content/basics";
import { STORAGE_KEY } from "@/lib/progress/local-store";
import { TutorialProvider } from "@/features/tutorial/tutorial-context";
import { BasicsStep } from "./BasicsStep";

vi.mock("next/navigation", () => ({ useRouter: () => ({ prefetch: vi.fn() }) }));

const saved = () => JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
const tab = (term: string) => screen.getByRole("tab", { name: new RegExp(`^${term}`) });

async function renderStep() {
  render(
    <TutorialProvider>
      <BasicsStep stepId="basics" />
    </TutorialProvider>,
  );
  await waitFor(() => expect(saved()).not.toBeNull());
}

describe("BasicsStep", () => {
  beforeEach(() => localStorage.clear());

  it("puts the guess before everything else it can focus", async () => {
    await renderStep();
    const controls = screen.getAllByRole("radio").concat(screen.getAllByRole("button"), screen.getAllByRole("tab"));
    const first = controls.reduce((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_PRECEDING ? b : a));
    expect(first).toBe(screen.getByRole("radio", { name: OPENING_OPTIONS[0]!.label }));
  });

  it("stores the guess, says the lesson comes back to it, and lets it change", async () => {
    await renderStep();
    expect(screen.queryByText(basicsText.pipAfterGuess)).toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: "Half an hour" }));
    await waitFor(() => expect(saved().notes.opening).toBe("half-hour"));
    expect(screen.getByText(basicsText.pipAfterGuess)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "An hour or more" }));
    await waitFor(() => expect(saved().notes.opening).toBe("hour-plus"));
    expect(screen.getByRole("radio", { name: "An hour or more" })).toBeChecked();
    expect(saved().completed).toEqual([]);
  });

  it("shows a stored guess as chosen on a return visit", async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 2, lastStep: "basics", completed: [], notes: { opening: "minutes" }, updatedAt: "" }));
    await renderStep();
    await waitFor(() => expect(screen.getByRole("radio", { name: "A few minutes" })).toBeChecked());
    expect(screen.getByText(basicsText.pipAfterGuess)).toBeInTheDocument();
  });

  it("is complete only once the guess is made and all four terms have been opened", async () => {
    await renderStep();
    // The first term starts open; open the other three.
    for (const t of TERMS.slice(1)) fireEvent.click(tab(t.term));
    expect(screen.getByText(/4 of 4 read/)).toBeInTheDocument();
    expect(screen.getByText(basicsText.guessLeft)).toBeInTheDocument();
    await act(async () => {});
    expect(saved().completed).toEqual([]);
    fireEvent.click(screen.getByRole("radio", { name: "A few minutes" }));
    await waitFor(() => expect(saved().completed).toEqual(["basics"]));
    expect(screen.getAllByText(basicsText.allDone).length).toBeGreaterThan(0);
  });

  it("is not complete with the guess alone", async () => {
    await renderStep();
    fireEvent.click(screen.getByRole("radio", { name: "A few minutes" }));
    fireEvent.click(tab("The stall"));
    await waitFor(() => expect(saved().notes.opening).toBe("minutes"));
    expect(saved().completed).toEqual([]);
    expect(screen.getByText(/2 of 4 read/)).toBeInTheDocument();
  });

  it("works as tabs: arrow keys open the next term and move focus to it", async () => {
    await renderStep();
    const pit = tab("Pit temperature");
    expect(pit).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveAccessibleName("Pit temperature");
    pit.focus();
    fireEvent.keyDown(pit, { key: "ArrowRight" });
    const internal = tab("Internal temperature");
    expect(internal).toHaveFocus();
    expect(internal).toHaveAttribute("aria-selected", "true");
    expect(internal).toHaveAccessibleName("Internal temperature (read)");
    expect(pit).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("tabpanel")).toHaveTextContent(TERMS[1]!.body);
    fireEvent.keyDown(internal, { key: "End" });
    expect(tab("Carryover")).toHaveFocus();
  });
});
