import type { Metadata } from "next";

import { DemoNotice } from "@/components/layout/demo-notice";
import { PageShell } from "@/components/layout/page-shell";
import { BookingScheduler } from "@/features/booking/components/booking-scheduler";
import { MEETING_DURATION_MINUTES } from "@/features/booking/constants";
import { CallAgenda } from "@/features/call-prep/components/call-agenda";
import { ClientTestimonials } from "@/features/call-prep/components/client-testimonials";

const DESCRIPTION = `A ${MEETING_DURATION_MINUTES}-minute call. Choose the date and time that suit you.`;

export const metadata: Metadata = {
  title: "Book your call",
  description: DESCRIPTION,
};

export default function BookPage() {
  return (
    <PageShell
      title="Book your call"
      description={DESCRIPTION}
      below={
        <>
          <CallAgenda />
          <ClientTestimonials />
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <BookingScheduler />
        <DemoNotice>
          The times shown are samples, not live calendar availability.
        </DemoNotice>
      </div>
    </PageShell>
  );
}
