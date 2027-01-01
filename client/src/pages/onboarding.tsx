import { useSearchParams } from "react-router";
import Onboarding, { type OnboardingStage } from "@/components/onboarding";
/**
 * -----------------------------------------------------------------
 * Main component
 */
export default function OnboardingPage() {

  // ### STATES

  const [searchParams] = useSearchParams();
  const stage = searchParams.get('stage');

  // ### COMPONENT

  return <Onboarding onlyStage={stage as OnboardingStage ?? undefined} />
}