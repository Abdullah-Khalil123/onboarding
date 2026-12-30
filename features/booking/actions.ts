"use server";

import { getOpenSlots } from "@/features/booking/availability";
import { MEETING_DURATION_MINUTES } from "@/features/booking/constants";
import { toCalendarEvent } from "@/features/booking/event";
import {
  confirmBooking,
  findLeadBooking,
  reserveBooking,
} from "@/features/booking/repository";
import {
  bookingRequestSchema,
  type BookingRequestInput,
} from "@/features/booking/schema";
import { GoogleCalendarError, saveEvent } from "@/lib/google-calendar";
import { getLeadToken } from "@/lib/lead-session";

export type BookingError = "invalid" | "no-lead" | "taken" | "failed";

export type RequestBookingResult =
  /** Not confirmed means it is saved, but Google sent no invite: the team follows up. */
  | { ok: true; confirmed: boolean; meetUrl: string | null }
  | { ok: false; error: BookingError };

/** Database messages can contain submitted data, so only their name is logged. */
function logFailure(what: string, error: unknown): void {
  if (error instanceof GoogleCalendarError) {
    console.error(what, error.message, error.status ?? "");
  } else {
    console.error(what, error instanceof Error ? error.name : "unknown error");
  }
}

async function isOpen(start: Date): Promise<boolean> {
  const slots = await getOpenSlots();

  return slots.some((slot) => slot.start.getTime() === start.getTime());
}

export async function requestBooking(
  input: BookingRequestInput,
): Promise<RequestBookingResult> {
  const result = bookingRequestSchema.safeParse(input);

  if (!result.success) return { ok: false, error: "invalid" };

  const token = await getLeadToken();

  if (!token) return { ok: false, error: "no-lead" };

  const { start, timeZone } = result.data;
  let booking: Awaited<ReturnType<typeof reserveBooking>>;

  try {
    const lead = await findLeadBooking(token);

    if (!lead) return { ok: false, error: "no-lead" };

    // Asking again for the time they already hold: it is only "taken" by them.
    const held =
      lead.booking?.status !== "cancelled" &&
      lead.booking?.startsAt.getTime() === start.getTime()
        ? lead.booking
        : null;

    if (held?.status === "confirmed") {
      return { ok: true, confirmed: true, meetUrl: held.meetUrl };
    }

    // The list on screen may be old, and the request may not come from our page.
    // A held request skips this and tries Google again.
    if (!held && !(await isOpen(start))) return { ok: false, error: "taken" };

    booking = await reserveBooking(lead.id, {
      startsAt: start,
      endsAt: new Date(start.getTime() + MEETING_DURATION_MINUTES * 60_000),
      timeZone,
    });
  } catch (error) {
    logFailure("Saving a booking failed:", error);
    return { ok: false, error: "failed" };
  }

  if (!booking) return { ok: false, error: "taken" };

  try {
    const meetUrl = await saveEvent(toCalendarEvent(booking.eventId, booking));
    await confirmBooking(booking, meetUrl);

    return { ok: true, confirmed: true, meetUrl };
  } catch (error) {
    // The time is reserved, so the lead is not lost: the team confirms it in
    // the admin app, which creates the event.
    logFailure("Adding a booking to Google Calendar failed:", error);
    return { ok: true, confirmed: false, meetUrl: null };
  }
}
