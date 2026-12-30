import type { CalendarEvent } from "@/lib/google-calendar";

type EventBooking = {
  startsAt: Date;
  endsAt: Date;
  lead: { fullName: string; email: string };
};

/**
 * What the calendar event says. The client sees all of it, so keep internal
 * notes and answers out. The admin app has a copy of this file.
 */
export function toCalendarEvent(
  id: string,
  { startsAt, endsAt, lead }: EventBooking,
): CalendarEvent {
  return {
    id,
    title: `Onboarding call: ${lead.fullName} and Zero Dawn Studios`,
    description:
      "We talk about your goals, current tools and priorities. Join with the Google Meet link in this invite.",
    startsAt,
    endsAt,
    guest: { name: lead.fullName, email: lead.email },
  };
}
