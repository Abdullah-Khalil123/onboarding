import type { Metadata } from "next";

import { DemoNotice } from "@/components/layout/demo-notice";
import { PageShell } from "@/components/layout/page-shell";
import { LeadsBoard } from "@/features/leads/components/leads-board";
import { LeadsSummary } from "@/features/leads/components/leads-summary";
import { getSampleLeads } from "@/features/leads/sample-leads";

export const metadata: Metadata = {
  title: "Leads",
  robots: { index: false, follow: false },
};

// TODO: this page has no login. Protect it before it shows real data.
export default function LeadsPage() {
  const leads = getSampleLeads();

  return (
    <PageShell
      title="Leads"
      description="Internal view of incoming enquiries."
      width="wide"
    >
      <div className="flex min-w-0 flex-col gap-6">
        <LeadsSummary leads={leads} />
        <LeadsBoard leads={leads} />
        <DemoNotice>
          These are sample leads, not real people or enquiries.
        </DemoNotice>
      </div>
    </PageShell>
  );
}
