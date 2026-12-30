import { z } from "zod";

import { BOOKING_RULES } from "@/features/booking/rules";

const DAY_MS = 24 * 60 * 60 * 1000;

function isIanaTimeZone(value: string): boolean {
  // Intl also accepts offsets such as "+05:00", which are not IANA names.
  if (value.startsWith("+") || value.startsWith("-")) return false;

  try {
    new Intl.DateTimeFormat("en-US", { timeZone: value });
    return true;
  } catch {
    return false;
  }
}

/** The end time is not accepted from the client: the server adds the slot length. */
export const bookingRequestSchema = z.object({
  start: z.iso
    .datetime()
    .transform((value) => new Date(value))
    .refine((date) => {
      const wait = date.getTime() - Date.now();
      return wait > 0 && wait <= BOOKING_RULES.maxDaysAhead * DAY_MS;
    }),
  timeZone: z.string().max(64).refine(isIanaTimeZone),
  attending: z.literal(true),
});

export type BookingRequestInput = z.input<typeof bookingRequestSchema>;
