import { PageShell } from "@/components/layout/page-shell";
import { StepIndicator } from "@/components/layout/step-indicator";
import { Card, CardContent } from "@/components/ui/card";
import { OnboardingForm } from "@/features/onboarding/components/onboarding-form";

export default function Home() {
  return (
    <PageShell
      title="Tell us about your project"
      description="CRM services, web development or something custom. Share a few details, then continue to booking."
    >
      <StepIndicator current="details" />
      <Card>
        <CardContent>
          <OnboardingForm />
        </CardContent>
      </Card>
    </PageShell>
  );
}
