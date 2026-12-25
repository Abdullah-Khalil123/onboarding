"use client";

import { useSyncExternalStore } from "react";

import { formatInstant, type DateStyle } from "@/features/dashboard/format";

const subscribe = () => () => {};

type LocalDateTimeProps = {
  iso: string;
  /**
   * Shown until hydration. Formatted on the server, so both sides of hydration
   * render the same text.
   */
  fallback: string;
  style: DateStyle;
};

/** An instant in the viewer's own locale and time zone. */
export function LocalDateTime({ iso, fallback, style }: LocalDateTimeProps) {
  const inBrowser = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return (
    <time dateTime={iso}>
      {inBrowser ? formatInstant(new Date(iso), style) : fallback}
    </time>
  );
}
