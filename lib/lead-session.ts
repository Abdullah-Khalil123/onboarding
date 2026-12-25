import "server-only";

import { cookies } from "next/headers";

const COOKIE_NAME = "lead_token";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export async function getLeadToken(): Promise<string | null> {
  const store = await cookies();

  return store.get(COOKIE_NAME)?.value ?? null;
}

/** Call from a server action or route handler only: cookies are read-only while rendering. */
export async function setLeadToken(token: string): Promise<void> {
  const store = await cookies();

  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}
