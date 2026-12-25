import { Badge } from "@/components/ui/badge";
import { STATUS_DETAILS } from "@/features/dashboard/status";
import type { LeadStatus } from "@/lib/generated/prisma/enums";

/** Text and icon carry the status, so colour is never the only cue. */
export function StatusBadge({ status }: { status: LeadStatus }) {
  const { label, icon: Icon, variant } = STATUS_DETAILS[status];

  return (
    <Badge variant={variant}>
      <Icon aria-hidden data-icon="inline-start" />
      {label}
    </Badge>
  );
}
