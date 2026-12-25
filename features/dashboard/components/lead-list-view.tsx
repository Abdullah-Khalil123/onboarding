import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LeadPagination } from "@/features/dashboard/components/lead-pagination";
import { LeadSearch } from "@/features/dashboard/components/lead-search";
import { LeadSummary } from "@/features/dashboard/components/lead-summary";
import { LeadTable } from "@/features/dashboard/components/lead-table";
import { StatusFilter } from "@/features/dashboard/components/status-filter";
import { getLeadCounts } from "@/features/dashboard/data/get-lead-counts";
import { getLeadList } from "@/features/dashboard/data/get-lead-list";
import type { ListParams } from "@/features/dashboard/list-params";

export async function LeadListView({ params }: { params: ListParams }) {
  const [counts, { leads, total, page, pageCount }] = await Promise.all([
    getLeadCounts(),
    getLeadList(params),
  ]);
  const filtered = params.q !== "" || params.status !== undefined;

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <LeadSummary counts={counts} />
      <div className="flex min-w-0 flex-col gap-3">
        <LeadSearch {...params} />
        <StatusFilter {...params} />
        <p role="status" className="text-sm text-muted-foreground">
          {total} {total === 1 ? "lead" : "leads"}
          {filtered && " found"}
        </p>
        <Card>
          <CardContent>
            {leads.length > 0 ? (
              <LeadTable leads={leads} />
            ) : filtered ? (
              <div className="flex flex-col items-center gap-3 text-center">
                <p className="text-muted-foreground">
                  No leads match your search or filter.
                </p>
                <Button asChild variant="outline" size="lg">
                  <Link href="/dashboard">Clear search and filter</Link>
                </Button>
              </div>
            ) : (
              <p className="text-center text-muted-foreground">
                No leads yet. They appear here as soon as someone starts the
                onboarding form.
              </p>
            )}
          </CardContent>
        </Card>
        <LeadPagination params={{ ...params, page }} pageCount={pageCount} />
      </div>
    </div>
  );
}
