import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { BRAND_NAME } from "@/components/brand/constants";
import { PageShell } from "@/components/layout/page-shell";
import { LoginForm } from "@/features/auth/components/login-form";
import { DASHBOARD_PATH } from "@/features/auth/constants";
import { getCurrentUser } from "@/features/auth/session";

export const metadata: Metadata = {
  title: "Team sign in",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <PageShell title="Team sign in" description={`For ${BRAND_NAME} team members.`}>
      <Suspense
        fallback={
          <p role="status" className="text-center text-muted-foreground">
            Loading...
          </p>
        }
      >
        <SignedOutLoginForm />
      </Suspense>
    </PageShell>
  );
}

async function SignedOutLoginForm() {
  if (await getCurrentUser()) redirect(DASHBOARD_PATH);

  return <LoginForm />;
}
