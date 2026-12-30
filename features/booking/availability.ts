import "server-only";

import { MEETING_DURATION_MINUTES } from "@/features/booking/constants";
import { getBookedTimes } from "@/features/booking/repository";
import { BOOKING_RULES } from "@/features/booking/rules";
import { computeOpenSlots } from "@/features/booking/slots";
import type { TimeSlot } from "@/features/booking/types";
import { getBusyTimes } from "@/lib/google-calendar";

const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;

/** Read fresh every time: a cached list would offer times that have gone. */
export async function getOpenSlots(): Promise<TimeSlot[]> {
  const now = new Date();
  const { minimumNoticeHours, maxDaysAhead, bufferMinutes } = BOOKING_RULES;
  // From the first possible start to the last possible end, plus the buffer.
  const from = new Date(
    now.getTime() + minimumNoticeHours * HOUR_MS - bufferMinutes * MINUTE_MS,
  );
  const to = new Date(
    now.getTime() +
      maxDaysAhead * 24 * HOUR_MS +
      (MEETING_DURATION_MINUTES + bufferMinutes) * MINUTE_MS,
  );

  const [busy, booked] = await Promise.all([
    getBusyTimes(from, to),
    getBookedTimes(from, to),
  ]);

  return computeOpenSlots({ now, busy: [...busy, ...booked] });
}
