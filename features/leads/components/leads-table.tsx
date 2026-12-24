import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "@/features/leads/components/status-badge";
import { formatSubmittedDate, getServiceLabel } from "@/features/leads/format";
import type { Lead } from "@/features/leads/types";

export function LeadsTable({ leads }: { leads: readonly Lead[] }) {
  return (
    <Table>
      <TableCaption className="sr-only">Leads</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Name</TableHead>
          <TableHead scope="col">Service</TableHead>
          <TableHead scope="col">Budget</TableHead>
          <TableHead scope="col">Start</TableHead>
          <TableHead scope="col">Status</TableHead>
          <TableHead scope="col">Submitted</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {leads.map((lead) => (
          <TableRow key={lead.id}>
            <TableHead scope="row">{lead.name}</TableHead>
            <TableCell>{getServiceLabel(lead.service)}</TableCell>
            <TableCell>{lead.budget}</TableCell>
            <TableCell>{lead.start}</TableCell>
            <TableCell>
              <StatusBadge status={lead.status} />
            </TableCell>
            <TableCell>
              <time dateTime={lead.submittedOn}>
                {formatSubmittedDate(lead.submittedOn)}
              </time>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
