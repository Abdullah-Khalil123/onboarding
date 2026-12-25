import type { Metadata } from "next";
import { Suspense } from "react";

import { requireUser } from "@/features/auth/session";
import { LeadDetailView } from "@/features/dashboard/components/lead-detail-view";
import { LoadingMessage } from "@/features/dashboard/components/loading-message";

// The lead's name stays out of the title, and so out of browser history.
export const metadata: Metadata = { title: "Lead" };

type LeadPageProps = {
  params: Promise<{ id: string }>;
};

export default function LeadPage({ params }: LeadPageProps) {
  return (
    <Suspense fallback={<LoadingMessage>Loading lead...</LoadingMessage>}>
      <Lead params={params} />
    </Suspense>
  );
}

async function Lead({ params }: LeadPageProps) {
  await requireUser();

  const { id } = await params;

  return <LeadDetailView id={id} />;
}
