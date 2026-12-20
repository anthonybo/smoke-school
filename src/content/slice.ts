export type SplitId = "a" | "b" | "c";
export type DirectionId = "across" | "with";

// Learner-facing words for the slicing step. Method: docs/research/tri-tip.md ("Grain: the main teaching
// point"): a tri-tip has two grain directions; cut it in two where they meet, then slice each piece across
// its own grain.
export const sliceText = {
  /** Pip says what "grain" is before anything is asked. His later lines are no longer than this one,
      so the column doesn't jump when they change. */
  pip: "The lines are the grain: the meat's fibres. Here they run two ways.",
  pipSplit: "Two pieces, one grain each. Now slice.",
  pipDone: "Across the grain, every time. That's the cut.",

  splitLegend: "1. Where does the grain turn?",
  splits: { a: "Line A", b: "Line B", c: "Line C" } satisfies Record<SplitId, string>,
  split: {
    a: "At line A the lines lean the same way on both sides. Look for where they change angle.",
    b: "At line B the lines change angle. Cut here and each piece has one grain.",
    c: "At line C the lines stand the same way on both sides. Look for where they change angle.",
  } satisfies Record<SplitId, string>,

  dirLegend: "2. Slice each piece which way?",
  /** Under the second question until the first is answered. */
  dirLocked: "Find the turn first.",
  dirs: { across: "Across the grain", with: "With the grain" } satisfies Record<DirectionId, string>,
  dirHints: { across: "Over the lines", with: "Along the lines" } satisfies Record<DirectionId, string>,
  dir: {
    across: "Cutting over the lines leaves short fibres in every slice. Tender.",
    with: "Cutting along the lines leaves long, chewy fibres. Cut over them.",
  } satisfies Record<DirectionId, string>,

  /** The tag in front of each answer's explanation. */
  tag: { right: "That's it", wrong: "Not yet" },
  /** Shown once both answers are right, with the way on. */
  done: "Step done",
  doneLine: "Cut it in two where the grain turns, then slice each piece across its grain.",
  onTo: (step: string) => `On to ${step}`,
  /** Drawn on the meat once it is sliced. */
  fibres: { across: "SHORT FIBRES", with: "LONG FIBRES" } satisfies Record<DirectionId, string>,
  label: (split: SplitId | null, cut: DirectionId | null) =>
    [
      "A cooked tri-tip seen from above. Its grain lines lean to the right on the left part and stand upright on the right part, changing angle at line B.",
      "Three lines, A, B and C, mark possible places to cut it in two.",
      split ? `It is cut at line ${split.toUpperCase()}.` : "",
      cut === "across" ? "Both pieces are sliced across their grain." : cut === "with" ? "Both pieces are sliced along their grain." : "",
    ]
      .filter(Boolean)
      .join(" "),
};

/** The split the method uses: where the two grain directions meet. */
export const RIGHT_SPLIT: SplitId = "b";
export const RIGHT_DIRECTION: DirectionId = "across";
