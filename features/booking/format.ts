import type { TimeSlot } from "@/features/booking/types";

// These use the browser's locale and time zone, so call them from the browser only.

export function formatDate(date: Date): string {
  return date.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatTimeRange({ start, end }: TimeSlot): string {
  return `${formatTime(start)} – ${formatTime(end)}`;
}
