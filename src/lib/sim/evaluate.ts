import { formatDuration, formatTemp } from "./format";
import type { CookPlan, CookResult, CutProfile, WrapKind } from "./types";

export type FeedbackTone = "good" | "close" | "off";

/** Three-part feedback: what happened, why, what to try next. `pip` is Pip's one short line. */
export interface Feedback {
  tone: FeedbackTone;
  /** Short label shown on the result stamp, e.g. "Crisp skin". */
  verdict: string;
  pip: string;
  what: string;
  why: string;
  next: string;
  /** The cook in two or three figures, the one that matters most first. */
  stats: { label: string; value: string }[];
  /** The result in a few words, for a row that compares options: "3 h 33 min, softer bark". */
  short: string;
}

/** Wing skin needs about 8 minutes of 375°F+ pit heat to render. A teaching threshold, not a sourced figure. */
export const WING_HOT_MINUTES = 8;

/** One rule for crisp skin, used by both the verdict and the drawing so they can never disagree. */
export function isCrisp(hotMinutes: number): boolean {
  return hotMinutes >= WING_HOT_MINUTES;
}

/** `cookedBoth`: the other heat plan has been cooked too, so "try the other one" no longer applies. */
export function evaluateWings(cut: CutProfile, result: CookResult, cookedBoth = false): Feedback {
  const seenBoth = "You have cooked both plans. Same temperature inside, different skin. Ribs are next.";
  const crisp = isCrisp(result.hotMinutes);
  const time = formatDuration(result.totalMinutes);
  // Wings barely carry over; quote the pull temperature so the words match Pip's LCD.
  const final = formatTemp(result.pulledAtF);
  const numbers = {
    stats: [
      { label: "Skin", value: crisp ? "Crisp" : "Rubbery" },
      { label: "Inside", value: final },
      { label: "Time", value: time },
    ],
    short: `${crisp ? "Crisp" : "Rubbery"} skin, ${time}`,
  };
  if (crisp) {
    return {
      ...numbers,
      tone: "good",
      verdict: "Crisp skin",
      pip: `${final} and the skin snaps. Smoke low, finish hot.`,
      what: `Done in ${time} at ${final} inside, with bite-through skin.`,
      why: "The low start took on smoke while the meat was raw. The hot finish rendered the fat under the skin.",
      next: cookedBoth ? seenBoth : "Try the low-only cook to see the difference at the same temperature.",
    };
  }
  return {
    ...numbers,
    tone: "off",
    verdict: "Rubbery skin",
    pip: `Safe at ${final}, but that skin is rubbery.`,
    what: `Done in ${time} at ${final} inside, but the skin stayed soft and chewy.`,
    why: `At low heat the meat passes ${formatTemp(cut.targets.safeF)} before the fat under the skin renders.`,
    next: cookedBoth ? seenBoth : "Run it again and finish hot: raise the grill to 425°F after 30 minutes.",
  };
}

export function evaluateRibs(
  cut: CutProfile,
  plan: CookPlan,
  result: CookResult,
  wrap: WrapKind,
): Feedback {
  const time = formatDuration(result.totalMinutes);
  const stall = formatDuration(result.stallMinutes);
  const pit = plan.phases[0]?.pitTempF ?? 250;
  if (result.timedOut) {
    return {
      tone: "off",
      verdict: "Not done",
      pip: "Still not tender. The pit is too low.",
      what: `After ${time} the ribs only reached ${formatTemp(result.pulledAtF)}.`,
      why: "The meat can never get hotter than the pit around it, and it slows as it gets close.",
      next: "Set the pit to 225–275°F.",
      stats: [
        { label: "Reached", value: formatTemp(result.pulledAtF) },
        { label: "Time", value: time },
      ],
      short: `Not done after ${time}`,
    };
  }
  const bark =
    wrap === "foil" ? "softer bark" : wrap === "paper" ? "firm bark" : "the best bark";
  const verdict = wrap === "none" ? "Slow but barky" : "Pushed through";
  const why =
    wrap === "none"
      ? `Unwrapped, the ribs sweat and the evaporation held them in the stall for ${stall}.`
      : // Foil seals; paper breathes a little.
        `The ${wrap} ${wrap === "foil" ? "stopped" : "cut"} the evaporation that causes the stall, so they only sat there ${stall}.`;
  const next =
    wrap === "none"
      ? "Try a foil wrap at the stall and compare the time."
      : wrap === "foil"
        ? "Try butcher paper: a little slower, but it keeps more bark."
        : "Try no wrap to see how long the stall lasts on its own.";
  return {
    tone: pit >= 225 && pit <= 275 ? "good" : "close",
    verdict,
    // ~200°F is the cue to check; the bend test decides (method.md: temperature alone is unreliable on ribs).
    pip:
      wrap === "none"
        ? `Stuck ${stall} in the stall. Now it bends and cracks: done.`
        : `Wrapped at the stall. At 200°F it bends and cracks: done.`,
    what: `Reached ${formatTemp(result.pulledAtF)} after ${time}, and the rack bends until the surface cracks: done, with ${bark}.`,
    why,
    next,
    stats: [
      { label: `To ${formatTemp(result.pulledAtF)}`, value: time },
      { label: "In the stall", value: stall },
      { label: "Bark", value: wrap === "foil" ? "Softer" : wrap === "paper" ? "Firm" : "Best" },
    ],
    short: `${time}, ${bark}`,
  };
}

export function evaluateTriTip(cut: CutProfile, result: CookResult): Feedback {
  const [lo, hi] = cut.targets.idealF;
  const pulled = formatTemp(result.pulledAtF);
  const final = formatTemp(result.finalCoreF);
  const rise = formatTemp(result.finalCoreF - result.pulledAtF).replace("°F", "°");
  const why = `The sear and the rest kept cooking it: it rose ${rise} after you pulled it at ${pulled}.`;
  const stats = [
    { label: "Ended at", value: final },
    { label: "Pulled at", value: pulled },
    { label: "Rise after the pull", value: `+${formatTemp(result.finalCoreF - result.pulledAtF)}` },
  ];
  // Bands with no gaps: rare below lo−3, medium-rare to hi+3, medium (USDA safe) to 150, then overshot.
  if (result.finalCoreF < lo - 3) {
    return {
      tone: "close",
      verdict: "Rare",
      stats,
      short: `${final}, rare`,
      pip: `Ended at ${final}. That's rare.`,
      what: `Pulled at ${pulled}, seared, rested: ${final}, rare.`,
      why,
      next: "For medium-rare, pull 10–15° later: 110–115°F.",
    };
  }
  // 145°F is medium and USDA's safe number for whole beef: a valid choice, not a failure.
  if (result.finalCoreF > hi + 3 && result.finalCoreF <= 150) {
    return {
      tone: "close",
      verdict: result.finalCoreF >= 145 ? "Medium, USDA safe" : "Medium",
      stats,
      short: `${final}, medium`,
      pip: result.finalCoreF >= 145 ? `Ended at ${final}: medium, and USDA's safe number.` : `Ended at ${final}: medium.`,
      what:
        result.finalCoreF >= 145
          ? `Pulled at ${pulled}, seared, rested: ${final}, medium. Safe by USDA (145°F + 3 min rest).`
          : `Pulled at ${pulled}, seared, rested: ${final}, medium, just under USDA's 145°F.`,
      why,
      next: `For medium-rare, pull at ${formatTemp(lo - 20)}–${formatTemp(hi - 20)} instead.`,
    };
  }
  if (result.finalCoreF > 150) {
    return {
      tone: "off",
      verdict: "Overshot",
      stats,
      short: `${final}, past medium-rare`,
      pip: `You pulled at ${pulled} but it ended at ${final}.`,
      what: `Pulled at ${pulled}, seared, rested: ${final}, past medium-rare.`,
      why,
      next: `Pull about 20° below the number you want: ${formatTemp(lo - 20)}–${formatTemp(hi - 20)}.`,
    };
  }
  return {
    tone: "good",
    verdict: "Medium-rare",
    stats,
    short: `${final}, medium-rare`,
    pip: `Pulled at ${pulled}, landed at ${final}. Spot on.`,
    what: `Pulled at ${pulled}, seared, rested: ${final}, medium-rare.`,
    why,
    next: "Slice it against the grain. That's the next step.",
  };
}
