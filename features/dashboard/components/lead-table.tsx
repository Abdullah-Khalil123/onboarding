import {
  Table,
  TableBody,
  TableCaption,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { LeadRow } from "@/features/dashboard/components/lead-row";
import type { LeadListItem } from "@/features/dashboard/data/get-lead-list";

const COLUMNS = [
  "Name and email",
  "Need, plan and start",
  "Progress",
  "Status",
  "Requested call",
  "Submitted",
];

export function LeadTable({ leads }: { leads: LeadListItem[] }) {
  return (
    // Narrower than this, the table scrolls inside its own container.
    <Table className="min-w-3xl">
      <TableCaption className="sr-only">Leads, newest first</TableCaption>
      <TableHeader>
        <TableRow>
          {COLUMNS.map((column) => (
            <TableHead key={column} scope="col" className="whitespace-normal">
              {column}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {leads.map((lead) => (
          <LeadRow key={lead.id} lead={lead} />
        ))}
      </TableBody>
    </Table>
  );
}
