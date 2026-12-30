import "server-only";

import { z } from "zod";

// The company's own calendar, reached with one stored sign-in (`yarn calendar:connect`).
// Visitors never sign in to Google. The admin app has a copy of this file.

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const API_URL = "https://www.googleapis.com/calendar/v3";
const TIMEOUT_MS = 10_000;
/** Renews the access token a little early, so it cannot expire mid-request. */
const EXPIRY_MARGIN_MS = 60_000;

export type BusyTime = { start: Date; end: Date };

export type CalendarEvent = {
  /** Chosen by us (see `newEventId`), so a retry cannot create a second event. */
  id: string;
  title: string;
  description: string;
  startsAt: Date;
  endsAt: Date;
  guest: { name: string; email: string };
};

/** Its message holds no personal data, so it is safe to log. */
export class GoogleCalendarError extends Error {
  override name = "GoogleCalendarError";

  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
  }
}

const envSchema = z.object({
  GOOGLE_CLIENT_ID: z.string().min(1),
  GOOGLE_CLIENT_SECRET: z.string().min(1),
  GOOGLE_REFRESH_TOKEN: z.string().min(1),
  GOOGLE_CALENDAR_ID: z.string().min(1),
});

const tokenSchema = z.object({
  access_token: z.string(),
  expires_in: z.number(),
});

const freeBusySchema = z.object({
  calendars: z.record(
    z.string(),
    z.object({
      errors: z.array(z.unknown()).optional(),
      busy: z
        .array(z.object({ start: z.coerce.date(), end: z.coerce.date() }))
        .default([]),
    }),
  ),
});

const eventSchema = z.object({ hangoutLink: z.url().optional() });

let cachedToken: { value: string; expiresAt: number } | undefined;

function getConfig() {
  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    const names = result.error.issues.map((issue) => issue.path.join("."));
    throw new GoogleCalendarError(`Not set: ${names.join(", ")}.`);
  }

  return result.data;
}

async function send(url: string, init: RequestInit): Promise<Response> {
  try {
    return await fetch(url, {
      ...init,
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new GoogleCalendarError("Google could not be reached.");
  }
}

async function getAccessToken(): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.value;
  }

  const config = getConfig();
  const response = await send(TOKEN_URL, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "refresh_token",
      client_id: config.GOOGLE_CLIENT_ID,
      client_secret: config.GOOGLE_CLIENT_SECRET,
      refresh_token: config.GOOGLE_REFRESH_TOKEN,
    }),
  });

  if (!response.ok) {
    throw new GoogleCalendarError(
      "Google refused the stored sign-in. Run `yarn calendar:connect` again.",
      response.status,
    );
  }

  const token = tokenSchema.parse(await response.json());
  cachedToken = {
    value: token.access_token,
    expiresAt: Date.now() + token.expires_in * 1000 - EXPIRY_MARGIN_MS,
  };

  return cachedToken.value;
}

async function callApi(
  method: "POST" | "PATCH" | "DELETE",
  path: string,
  body?: unknown,
): Promise<Response> {
  const token = await getAccessToken();

  return send(`${API_URL}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

function eventsPath(eventId = ""): string {
  const calendar = encodeURIComponent(getConfig().GOOGLE_CALENDAR_ID);
  const id = eventId && `/${encodeURIComponent(eventId)}`;

  // Version 1 is what makes Google act on the Meet link. `all` emails the guest.
  return `/calendars/${calendar}/events${id}?conferenceDataVersion=1&sendUpdates=all`;
}

/** Google allows only 0-9 and a-v in an event id, which a UUID without dashes meets. */
export function newEventId(): string {
  return crypto.randomUUID().replaceAll("-", "");
}

/** Busy times on the bookings calendar and on the account's main calendar. */
export async function getBusyTimes(from: Date, to: Date): Promise<BusyTime[]> {
  const ids = [getConfig().GOOGLE_CALENDAR_ID, "primary"];
  const response = await callApi("POST", "/freeBusy", {
    timeMin: from.toISOString(),
    timeMax: to.toISOString(),
    items: ids.map((id) => ({ id })),
  });

  if (!response.ok) {
    throw new GoogleCalendarError("Reading busy times failed.", response.status);
  }

  const { calendars } = freeBusySchema.parse(await response.json());

  return ids.flatMap((id) => {
    const calendar = calendars[id];

    // Google reports these inside a 200. Ignoring them would show busy times as free.
    if (!calendar || calendar.errors?.length) {
      throw new GoogleCalendarError("A calendar's busy times are unavailable.");
    }

    return calendar.busy;
  });
}

/**
 * Creates the event with a Meet link, or moves it if it already exists. Google
 * emails the guest either way. Returns the Meet link, or null if Google is
 * still making it: the guest's invite has it regardless.
 */
export async function saveEvent(event: CalendarEvent): Promise<string | null> {
  const details = {
    summary: event.title,
    description: event.description,
    start: { dateTime: event.startsAt.toISOString() },
    end: { dateTime: event.endsAt.toISOString() },
    attendees: [{ email: event.guest.email, displayName: event.guest.name }],
    // Brings back an event that someone deleted by hand.
    status: "confirmed",
  };

  let response = await callApi("POST", eventsPath(), {
    ...details,
    id: event.id,
    conferenceData: {
      createRequest: {
        requestId: event.id,
        conferenceSolutionKey: { type: "hangoutsMeet" },
      },
    },
  });

  if (response.status === 409) {
    response = await callApi("PATCH", eventsPath(event.id), details);
  }

  if (!response.ok) {
    throw new GoogleCalendarError("Saving an event failed.", response.status);
  }

  return eventSchema.parse(await response.json()).hangoutLink ?? null;
}

/** Google emails the guest that it is cancelled. An event already gone is fine. */
export async function deleteEvent(eventId: string): Promise<void> {
  const response = await callApi("DELETE", eventsPath(eventId));

  if (!response.ok && response.status !== 404 && response.status !== 410) {
    throw new GoogleCalendarError("Deleting an event failed.", response.status);
  }
}
