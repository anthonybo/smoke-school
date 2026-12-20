import { StepScreen } from "@/features/tutorial/StepScreen";
import { stepMetadata } from "../step-page";

export const metadata = stepMetadata("tri-tip");

export default function Page() {
  return <StepScreen stepId="tri-tip" />;
}
