import { PageShell } from "@/components/layout/page-shell";
import { OnboardingFlow } from "@/features/onboarding/components/onboarding-flow";

export default function Home() {
  return (
    <PageShell
      title="Let's sort out your next step"
      description="ZeroDawn helps GoHighLevel users with onboarding, support, CRM builds, websites and custom solutions. Tell us where you need a hand, then pick a time to talk."
    >
      <OnboardingFlow />
    </PageShell>
  );
}
