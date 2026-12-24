"use client";

import { useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { LeadsTable } from "@/features/leads/components/leads-table";
import {
  StatusFilter,
  type StatusFilterValue,
} from "@/features/leads/components/status-filter";
import type { Lead } from "@/features/leads/types";

export function LeadsBoard({ leads }: { leads: readonly Lead[] }) {
  const [filter, setFilter] = useState<StatusFilterValue>("all");
  const visibleLeads =
    filter === "all" ? leads : leads.filter((lead) => lead.status === filter);

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <StatusFilter value={filter} onChange={setFilter} />
      <p role="status" className="text-sm text-muted-foreground">
        Showing {visibleLeads.length} of {leads.length} leads
      </p>
      <Card>
        <CardContent>
          {visibleLeads.length > 0 ? (
            <LeadsTable leads={visibleLeads} />
          ) : (
            <p className="text-center text-muted-foreground">
              No leads with this status.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
