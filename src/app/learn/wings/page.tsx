import { StepScreen } from "@/features/tutorial/StepScreen";
import { stepMetadata } from "../step-page";

export const metadata = stepMetadata("wings");

export default function Page() {
  return <StepScreen stepId="wings" />;
}
