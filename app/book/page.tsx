import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

import { PageShell } from "@/components/layout/page-shell";
import { getOpenSlots } from "@/features/booking/availability";
import { BookingLoading } from "@/features/booking/components/booking-loading";
import { BookingScheduler } from "@/features/booking/components/booking-scheduler";
import { MEETING_DURATION_MINUTES } from "@/features/booking/constants";
import type { TimeSlot } from "@/features/booking/types";
import { CallAgenda } from "@/features/call-prep/components/call-agenda";
import { ClientTestimonials } from "@/features/call-prep/components/client-testimonials";
import { GoogleCalendarError } from "@/lib/google-calendar";

const DESCRIPTION = `A ${MEETING_DURATION_MINUTES}-minute call. Choose the date and time that suit you.`;

export const metadata: Metadata = {
  title: "Book your call",
  description: DESCRIPTION,
};

/** Returns null on failure. Database messages can hold data, so only their name is logged. */
async function loadOpenSlots(): Promise<TimeSlot[] | null> {
  try {
    return await getOpenSlots();
  } catch (error) {
    const what = "Loading open times failed:";

    if (error instanceof GoogleCalendarError) {
      console.error(what, error.message, error.status ?? "");
    } else {
      console.error(what, error instanceof Error ? error.name : "unknown error");
    }
    return null;
  }
}

async function OpenTimes() {
  // Open times change by the minute, so none are prerendered.
  await connection();

  return <BookingScheduler slots={await loadOpenSlots()} />;
}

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
      <Suspense fallback={<BookingLoading />}>
        <OpenTimes />
      </Suspense>
    </PageShell>
  );
}
