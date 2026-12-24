import type { Metadata } from "next";

import { DemoNotice } from "@/components/layout/demo-notice";
import { PageShell } from "@/components/layout/page-shell";
import { BookingScheduler } from "@/features/booking/components/booking-scheduler";
import { MEETING_DURATION_MINUTES } from "@/features/booking/constants";

export const metadata: Metadata = {
  title: "Book a meeting",
  description: `Choose a date and time for a ${MEETING_DURATION_MINUTES}-minute meeting.`,
};

export default function BookPage() {
  return (
    <PageShell
      title="Book a meeting"
      description={`Choose a date and time for a ${MEETING_DURATION_MINUTES}-minute meeting.`}
    >
      <div className="flex flex-col gap-4">
        <BookingScheduler />
        <DemoNotice>
          This is a demo with sample times. No meeting is actually booked.
        </DemoNotice>
      </div>
    </PageShell>
  );
}
