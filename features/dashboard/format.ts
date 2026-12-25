export type DateStyle = "date" | "dateTime";

const OPTIONS: Record<DateStyle, Intl.DateTimeFormatOptions> = {
  date: { month: "short", day: "numeric", year: "numeric" },
  dateTime: {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  },
};

/** Without a locale and time zone, the runtime's own are used. */
export function formatInstant(
  date: Date,
  style: DateStyle,
  locale?: string,
  timeZone?: string,
): string {
  return new Intl.DateTimeFormat(locale, { ...OPTIONS[style], timeZone }).format(
    date,
  );
}

/** For server rendering, where the viewer's time zone is unknown. */
export function formatUtc(date: Date, style: DateStyle): string {
  return formatInstant(date, style, "en-US", "UTC");
}
