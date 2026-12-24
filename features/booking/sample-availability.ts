import { MEETING_DURATION_MINUTES } from "@/features/booking/constants";
import type { TimeSlot } from "@/features/booking/types";

// Sample start times as [hour, minute] in the visitor's local time.
const SAMPLE_START_TIMES: ReadonlyArray<readonly [number, number]> = [
  [9, 0],
  [9, 30],
  [10, 30],
  [11, 0],
  [13, 30],
  [14, 0],
  [15, 30],
  [16, 0],
];

/**
 * The only source of slot data. Replace this with real calendar availability
 * later (which will most likely make it async).
 *
 * Reads the current time, so call it from the browser only.
 */
export function getAvailableSlots(date: Date): TimeSlot[] {
  const now = Date.now();

  return SAMPLE_START_TIMES.map(([hour, minute]) => {
    const start = new Date(date);
    start.setHours(hour, minute, 0, 0);
    const end = new Date(start);
    end.setMinutes(end.getMinutes() + MEETING_DURATION_MINUTES);

    return { start, end };
  }).filter((slot) => slot.start.getTime() > now);
}
