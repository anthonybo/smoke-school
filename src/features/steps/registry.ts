import type { ComponentType } from "react";
import type { StepId } from "@/content/steps";
import { BasicsStep } from "./basics/BasicsStep";
import { CheckStep } from "./check/CheckStep";
import { RibsStep } from "./ribs/RibsStep";
import { SliceStep } from "./slice/SliceStep";
import { TriTipStep } from "./tri-tip/TriTipStep";
import { WingsStep } from "./wings/WingsStep";

export const STEP_COMPONENTS: Record<StepId, ComponentType<{ stepId: StepId }>> = {
  basics: BasicsStep,
  wings: WingsStep,
  ribs: RibsStep,
  "tri-tip": TriTipStep,
  slice: SliceStep,
  check: CheckStep,
};
