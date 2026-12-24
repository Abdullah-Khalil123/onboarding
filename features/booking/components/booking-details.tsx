import { MEETING_DURATION_LABEL } from "@/features/booking/constants";
import { formatDate, formatTimeRange } from "@/features/booking/format";
import type { TimeSlot } from "@/features/booking/types";

type BookingDetailsProps = {
  slot: TimeSlot;
  timeZone: string;
};

export function BookingDetails({ slot, timeZone }: BookingDetailsProps) {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
      <dt className="text-muted-foreground">Date</dt>
      <dd>{formatDate(slot.start)}</dd>
      <dt className="text-muted-foreground">Time</dt>
      <dd>{formatTimeRange(slot)}</dd>
      <dt className="text-muted-foreground">Length</dt>
      <dd>{MEETING_DURATION_LABEL}</dd>
      <dt className="text-muted-foreground">Time zone</dt>
      <dd className="break-words">{timeZone}</dd>
    </dl>
  );
}
