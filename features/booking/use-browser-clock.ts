import { useSyncExternalStore } from "react";

type BrowserClock = {
  today: Date;
  timeZone: string;
};

const subscribe = () => () => {};

// A string snapshot stays equal between renders, which useSyncExternalStore requires.
function getSnapshot(): string {
  const now = new Date();
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return [now.getFullYear(), now.getMonth(), now.getDate(), timeZone].join("|");
}

const getServerSnapshot = () => null;

/**
 * The visitor's current day and time zone. Returns null during prerendering and
 * hydration, where neither is known, so the server and client markup match.
 */
export function useBrowserClock(): BrowserClock | null {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (snapshot === null) return null;

  const [year, month, day, timeZone] = snapshot.split("|");

  return {
    today: new Date(Number(year), Number(month), Number(day)),
    timeZone,
  };
}
