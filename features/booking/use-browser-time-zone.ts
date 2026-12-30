import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

const getSnapshot = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

const getServerSnapshot = () => null;

/**
 * The visitor's time zone. Returns null during prerendering and hydration, where
 * it is not known, so the server and client markup match.
 */
export function useBrowserTimeZone(): string | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
