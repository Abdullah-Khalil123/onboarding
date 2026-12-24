import type { Metadata } from "next";

import { DemoNotice } from "@/components/layout/demo-notice";
import { PageShell } from "@/components/layout/page-shell";
import { WelcomeChecklist } from "@/features/welcome/components/welcome-checklist";

export const metadata: Metadata = {
  title: "Welcome",
  description: "A short checklist to get your project set up.",
};

export default function WelcomePage() {
  return (
    <PageShell
      title="Welcome aboard"
      description="Thanks for choosing to work with us. These tasks help us get your project started."
    >
      <div className="flex flex-col gap-4">
        <WelcomeChecklist />
        <DemoNotice>
          This is a demo. Your ticks are not saved and reset when you reload the
          page.
        </DemoNotice>
      </div>
    </PageShell>
  );
}
