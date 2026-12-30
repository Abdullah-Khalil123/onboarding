/** When clients can book. Change these here: nothing else repeats them. */
export const BOOKING_RULES = {
  /** The IANA time zone the working days and hours are in. */
  timeZone: "Asia/Karachi",
  /** 0 is Sunday. */
  workingDays: [1, 2, 3, 4, 5],
  opensAtHour: 9,
  /** A call must end by this hour. */
  closesAtHour: 17,
  /** Minutes from one start time to the next. */
  slotStepMinutes: 30,
  /** Kept free before and after everything in the calendar. */
  bufferMinutes: 15,
  minimumNoticeHours: 24,
  maxDaysAhead: 30,
} as const;
