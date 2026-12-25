"use server";

import { MEETING_DURATION_MINUTES } from "@/features/booking/constants";
import { saveBookingRequest } from "@/features/booking/repository";
import {
  bookingRequestSchema,
  type BookingRequestInput,
} from "@/features/booking/schema";
import { getLeadToken } from "@/lib/lead-session";

export type BookingError = "invalid" | "no-lead" | "failed";

export type RequestBookingResult =
  | { ok: true }
  | { ok: false; error: BookingError };

export async function requestBooking(
  input: BookingRequestInput,
): Promise<RequestBookingResult> {
  const result = bookingRequestSchema.safeParse(input);

  if (!result.success) return { ok: false, error: "invalid" };

  const token = await getLeadToken();

  if (!token) return { ok: false, error: "no-lead" };

  const { start, timeZone } = result.data;
  const end = new Date(start.getTime() + MEETING_DURATION_MINUTES * 60_000);

  try {
    const saved = await saveBookingRequest(token, {
      startsAt: start,
      endsAt: end,
      timeZone,
    });

    return saved ? { ok: true } : { ok: false, error: "no-lead" };
  } catch (error) {
    // Only the error's name: database messages can contain submitted data.
    console.error(
      "Saving a booking request failed:",
      error instanceof Error ? error.name : "unknown error",
    );
    return { ok: false, error: "failed" };
  }
}
