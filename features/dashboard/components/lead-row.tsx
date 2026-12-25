import Link from "next/link";

import { TableCell, TableHead, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/features/dashboard/components/status-badge";
import { ViewerTime } from "@/features/dashboard/components/viewer-time";
import type { LeadListItem } from "@/features/dashboard/data/get-lead-list";
import { getAnswerLabel, STEP_LABELS } from "@/features/dashboard/labels";

const NONE = "—";

export function LeadRow({ lead }: { lead: LeadListItem }) {
  const { booking, need, highlevelPlan, startTime } = lead;

  return (
    <TableRow>
      <TableHead
        scope="row"
        className="w-1/4 py-2 whitespace-normal wrap-anywhere"
      >
        <Link
          href={`/dashboard/leads/${lead.id}`}
          className="rounded-sm underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {lead.fullName}
        </Link>
        <span className="block font-normal text-muted-foreground">
          {lead.email}
        </span>
      </TableHead>
      <TableCell className="w-1/4 whitespace-normal">
        <span className="block">
          {need ? getAnswerLabel("need", need) : NONE}
        </span>
        <span className="block text-muted-foreground">
          Plan:{" "}
          {highlevelPlan
            ? getAnswerLabel("highlevelPlan", highlevelPlan)
            : NONE}
        </span>
        <span className="block text-muted-foreground">
          Start: {startTime ? getAnswerLabel("startTime", startTime) : NONE}
        </span>
      </TableCell>
      <TableCell className="whitespace-normal">
        {lead.completedAt ? STEP_LABELS.completed : STEP_LABELS[lead.lastStep]}
      </TableCell>
      <TableCell>
        <StatusBadge status={lead.status} />
      </TableCell>
      <TableCell className="whitespace-normal">
        {booking && booking.status !== "cancelled" ? (
          <ViewerTime date={booking.startsAt} />
        ) : (
          NONE
        )}
      </TableCell>
      <TableCell className="whitespace-normal">
        <ViewerTime date={lead.createdAt} style="date" />
      </TableCell>
    </TableRow>
  );
}
