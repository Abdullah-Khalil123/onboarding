import { DetailList } from "@/features/dashboard/components/detail-list";
import { SectionCard } from "@/features/dashboard/components/section-card";
import { ViewerTime } from "@/features/dashboard/components/viewer-time";
import type { LeadDetail } from "@/features/dashboard/data/get-lead";
import { formatInstant } from "@/features/dashboard/format";
import { BOOKING_STATUS_LABELS } from "@/features/dashboard/labels";

/** A time zone this server does not know must not break the page. */
function formatForClient(date: Date, timeZone: string): string {
  try {
    return formatInstant(date, "dateTime", "en-US", timeZone);
  } catch {
    return "Unknown time zone";
  }
}

export function BookingCard({ booking }: { booking: LeadDetail["booking"] }) {
  if (!booking) {
    return (
      <SectionCard title="Call request">
        <p className="text-muted-foreground">No call requested yet.</p>
      </SectionCard>
    );
  }

  const { startsAt, endsAt, timeZone, status, attendanceConfirmed } = booking;
  const minutes = Math.round((endsAt.getTime() - startsAt.getTime()) / 60_000);

  return (
    <SectionCard title="Call request">
      <DetailList
        items={[
          {
            label: `Client's time (${timeZone})`,
            value: formatForClient(startsAt, timeZone),
          },
          { label: "Your time", value: <ViewerTime date={startsAt} /> },
          { label: "Length", value: `${minutes} minutes` },
          { label: "Booking status", value: BOOKING_STATUS_LABELS[status] },
          {
            label: "Attendance box",
            value: attendanceConfirmed ? "Ticked" : "Not ticked",
          },
        ]}
      />
    </SectionCard>
  );
}
