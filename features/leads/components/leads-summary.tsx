import { Card, CardContent } from "@/components/ui/card";
import { STATUS_DETAILS } from "@/features/leads/status";
import { LEAD_STATUSES, type Lead } from "@/features/leads/types";

export function LeadsSummary({ leads }: { leads: readonly Lead[] }) {
  const counts = [
    { label: "All leads", value: leads.length },
    ...LEAD_STATUSES.map((status) => ({
      label: STATUS_DETAILS[status].label,
      value: leads.filter((lead) => lead.status === status).length,
    })),
  ];

  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {counts.map(({ label, value }) => (
        <Card key={label} size="sm">
          <CardContent className="flex flex-col gap-1">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-2xl font-semibold tabular-nums">{value}</dd>
          </CardContent>
        </Card>
      ))}
    </dl>
  );
}
