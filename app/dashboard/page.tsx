import type { Metadata } from "next";
import { Suspense } from "react";

import { requireUser } from "@/features/auth/session";
import { LeadListView } from "@/features/dashboard/components/lead-list-view";
import { LoadingMessage } from "@/features/dashboard/components/loading-message";
import {
  parseListParams,
  type SearchParams,
} from "@/features/dashboard/list-params";

export const metadata: Metadata = { title: "Leads" };

type DashboardPageProps = {
  searchParams: Promise<SearchParams>;
};

export default function DashboardPage({ searchParams }: DashboardPageProps) {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">Leads</h1>
      <Suspense fallback={<LoadingMessage>Loading leads...</LoadingMessage>}>
        <Leads searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Leads({ searchParams }: DashboardPageProps) {
  await requireUser();

  return <LeadListView params={parseListParams(await searchParams)} />;
}
