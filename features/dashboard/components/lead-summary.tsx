import { Card, CardContent } from "@/components/ui/card";
import type { LeadCounts } from "@/features/dashboard/data/get-lead-counts";

export function LeadSummary({ counts }: { counts: LeadCounts }) {
  const items = [
    { label: "All leads", value: counts.all },
    { label: "New", value: counts.new },
    { label: "Booked", value: counts.booked },
    { label: "Follow up", value: counts.followUp },
  ];

  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map(({ label, value }) => (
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
