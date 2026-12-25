import "server-only";

import { cookies } from "next/headers";

import { getDb } from "@/lib/db";

import { SESSION_COOKIE, SESSION_MAX_AGE_SECONDS } from "./constants";
import { createToken, sha256 } from "./token";

/** Server actions and route handlers only: rendering cannot set cookies. */
export async function startSession(userId: string): Promise<void> {
  const store = await cookies();
  const previous = store.get(SESSION_COOKIE)?.value;
  const token = createToken();
  const now = new Date();

  await getDb().$transaction([
    // This user's expired sessions, and the one this browser is replacing.
    getDb().session.deleteMany({
      where: {
        OR: [
          { userId, expiresAt: { lte: now } },
          ...(previous ? [{ tokenHash: sha256(previous) }] : []),
        ],
      },
    }),
    getDb().session.create({
      data: {
        tokenHash: sha256(token),
        userId,
        expiresAt: new Date(now.getTime() + SESSION_MAX_AGE_SECONDS * 1000),
      },
    }),
  ]);

  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

/** Removes the cookie even if the database cannot be reached. */
export async function endSession(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  store.delete(SESSION_COOKIE);

  if (!token) return;

  await getDb().session.deleteMany({ where: { tokenHash: sha256(token) } });
}
