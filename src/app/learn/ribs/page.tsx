import { StepScreen } from "@/features/tutorial/StepScreen";
import { stepMetadata } from "../step-page";

export const metadata = stepMetadata("ribs");

export default function Page() {
  return <StepScreen stepId="ribs" />;
}
