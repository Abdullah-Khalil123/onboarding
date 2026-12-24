import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BookingDetails } from "@/features/booking/components/booking-details";
import { MEETING_DURATION_MINUTES } from "@/features/booking/constants";
import { formatDate } from "@/features/booking/format";
import type { TimeSlot } from "@/features/booking/types";

type EmailPreviewProps = {
  slot: TimeSlot;
  timeZone: string;
};

export function EmailPreview({ slot, timeZone }: EmailPreviewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Email preview</h2>
        </CardTitle>
        <CardDescription>
          A preview of the confirmation email. It has not been sent.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-hidden rounded-lg border">
          <p className="border-b bg-muted/50 p-3">
            <span className="text-muted-foreground">Subject: </span>
            <span className="font-medium">
              Your {MEETING_DURATION_MINUTES}-minute meeting on{" "}
              {formatDate(slot.start)}
            </span>
          </p>
          <div className="flex flex-col gap-4 p-3">
            <p>Hi there,</p>
            <p>Here are the details of your meeting.</p>
            <BookingDetails slot={slot} timeZone={timeZone} />
            <p className="rounded-lg border border-dashed p-3 text-center text-muted-foreground">
              Meeting link will appear here
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
