import { Button } from "@/components/ui/button";
import { STATUS_DETAILS } from "@/features/leads/status";
import { LEAD_STATUSES, type LeadStatus } from "@/features/leads/types";

export type StatusFilterValue = LeadStatus | "all";

const FILTERS: readonly StatusFilterValue[] = ["all", ...LEAD_STATUSES];

type StatusFilterProps = {
  value: StatusFilterValue;
  onChange: (value: StatusFilterValue) => void;
};

export function StatusFilter({ value, onChange }: StatusFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter by status"
      className="flex flex-wrap gap-2"
    >
      {FILTERS.map((filter) => (
        <Button
          key={filter}
          size="lg"
          variant={filter === value ? "default" : "outline"}
          aria-pressed={filter === value}
          onClick={() => onChange(filter)}
        >
          {filter === "all" ? "All" : STATUS_DETAILS[filter].label}
        </Button>
      ))}
    </div>
  );
}
