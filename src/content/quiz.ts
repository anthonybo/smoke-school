export interface QuizQuestion {
  id: string;
  prompt: string;
  options: { id: string; label: string }[];
  answer: string;
  explain: string;
}

export const quizText = {
  pip: "Three questions. Wrong answers just come with the why.",
  /** Pip's closing line, by how many were right. */
  closing: (right: number, total: number) =>
    right === total
      ? "All three. That's the lesson. Go cook something."
      : `${total - right} to revisit. The why is under each one.`,
  summaryTitle: "Cook to temperature, not time",
  summary: [
    "Set the pit; read the meat. The internal temperature says when it's done.",
    "Ribs stall around 150–170°F for about an hour (brisket stalls for many). A wrap pushes through.",
    "Ribs are done when the rack bends and cracks; ~200°F is the cue to check.",
    "Big cuts like tri-tip: pull before your target, carryover finishes it. Wings: pull at the target.",
    "Safe and tasty differ: 165°F for poultry; 145°F plus a 3-minute rest for whole beef and pork.",
  ],
};

export const QUESTIONS: QuizQuestion[] = [
  {
    id: "stall",
    prompt: "Your ribs sit at 160°F for an hour. What's going on?",
    options: [
      { id: "stall", label: "The stall: the meat is sweating and cooling itself" },
      { id: "broken", label: "The grill is losing heat" },
      { id: "done", label: "They're done" },
    ],
    answer: "stall",
    explain: "Evaporation cools the surface and holds the temperature flat. Wrap them, or wait it out.",
  },
  {
    id: "pull",
    prompt: "You want tri-tip at about 132°F after a hard sear. When do you pull it?",
    options: [
      { id: "112", label: "112°F" },
      { id: "132", label: "132°F" },
      { id: "145", label: "145°F" },
    ],
    answer: "112",
    explain: "The sear and rest add roughly 20°F. Pull at 132°F and you end near 150°F.",
  },
  {
    id: "safe",
    prompt: "What is the USDA safe minimum for chicken wings?",
    options: [
      { id: "145", label: "145°F" },
      { id: "165", label: "165°F" },
      { id: "190", label: "190°F" },
    ],
    answer: "165",
    explain: "165°F is safe. Pitmasters take wings to 175°F or higher for texture, not safety.",
  },
];
