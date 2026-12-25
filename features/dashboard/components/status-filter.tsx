import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  dashboardHref,
  type ListParams,
} from "@/features/dashboard/list-params";
import { LEAD_STATUSES, STATUS_DETAILS } from "@/features/dashboard/status";

const FILTERS = [undefined, ...LEAD_STATUSES];

export function StatusFilter({ q, status }: ListParams) {
  return (
    <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
      {FILTERS.map((filter) => (
        <Button
          key={filter ?? "all"}
          asChild
          size="lg"
          variant={filter === status ? "default" : "outline"}
        >
          <Link
            href={dashboardHref({ q, status: filter, page: 1 })}
            aria-current={filter === status ? "true" : undefined}
          >
            {filter ? STATUS_DETAILS[filter].label : "All"}
          </Link>
        </Button>
      ))}
    </nav>
  );
}
