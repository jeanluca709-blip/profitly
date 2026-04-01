import { redirect } from "next/navigation";

import { OnboardingFlow } from "@/components/profitly/onboarding-flow";
import { getServerProfile, requireAuthenticatedUser } from "@/lib/auth";
import { isOnboardingComplete } from "@/lib/profitly";

export default async function OnboardingPage() {
  const user = await requireAuthenticatedUser();
  const profile = await getServerProfile(user.id);

  if (isOnboardingComplete(profile)) {
    redirect("/dashboard");
  }

  return <OnboardingFlow />;
}
