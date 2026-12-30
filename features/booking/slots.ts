import { TZDate } from "@date-fns/tz";

import { MEETING_DURATION_MINUTES } from "@/features/booking/constants";
import { BOOKING_RULES } from "@/features/booking/rules";
import type { TimeSlot } from "@/features/booking/types";
import type { BusyTime } from "@/lib/google-calendar";

/** The shape of BOOKING_RULES, without its literal values, so tests can vary it. */
export type BookingRules = {
  timeZone: string;
  workingDays: readonly number[];
  opensAtHour: number;
  closesAtHour: number;
  slotStepMinutes: number;
  bufferMinutes: number;
  minimumNoticeHours: number;
  maxDaysAhead: number;
};

const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

/**
 * The moment a clock in the zone shows this time, or null if the clocks skip it.
 * TZDate alone picks either pass through a repeated hour, depending on the
 * server's own zone, so take the first.
 */
function zonedTime(
  year: number,
  month: number,
  day: number,
  minuteOfDay: number,
  timeZone: string,
): number | null {
  const hour = Math.floor(minuteOfDay / 60);
  const minute = minuteOfDay % 60;
  const guess = new TZDate(year, month, day, hour, minute, timeZone).getTime();

  const match = [guess - HOUR_MS, guess].find((time) => {
    const shown = new TZDate(time, timeZone);
    return shown.getHours() === hour && shown.getMinutes() === minute;
  });

  return match ?? null;
}

/** The start times that can be booked, earliest first. */
export function computeOpenSlots(
  { now, busy }: { now: Date; busy: BusyTime[] },
  rules: BookingRules = BOOKING_RULES,
): TimeSlot[] {
  const earliest = now.getTime() + rules.minimumNoticeHours * HOUR_MS;
  const latest = now.getTime() + rules.maxDaysAhead * DAY_MS;
  const buffer = rules.bufferMinutes * MINUTE_MS;
  const lastStartMinute = rules.closesAtHour * 60 - MEETING_DURATION_MINUTES;
  // Days are counted on the business's calendar, not the server's.
  const today = new TZDate(now.getTime(), rules.timeZone);
  const slots: TimeSlot[] = [];

  // One day more than the limit, as a clock change can push it into the next date.
  for (let ahead = 0; ahead <= rules.maxDaysAhead + 1; ahead++) {
    const year = today.getFullYear();
    const month = today.getMonth();
    const day = today.getDate() + ahead;

    // The weekday of the date itself, free of any time zone.
    const weekday = new Date(Date.UTC(year, month, day)).getUTCDay();
    if (!rules.workingDays.includes(weekday)) continue;

    for (
      let minute = rules.opensAtHour * 60;
      minute <= lastStartMinute;
      minute += rules.slotStepMinutes
    ) {
      const start = zonedTime(year, month, day, minute, rules.timeZone);
      if (start === null) continue;

      const end = start + MEETING_DURATION_MINUTES * MINUTE_MS;

      if (start < earliest || start > latest) continue;

      const isTaken = busy.some(
        (time) =>
          start < time.end.getTime() + buffer &&
          end > time.start.getTime() - buffer,
      );

      if (!isTaken) slots.push({ start: new Date(start), end: new Date(end) });
    }
  }

  return slots;
}
