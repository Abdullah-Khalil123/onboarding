import "server-only";

import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

import { getDb } from "@/lib/db";

import { LOGIN_PATH, SESSION_COOKIE } from "./constants";
import { sha256 } from "./token";

export type CurrentUser = { id: string; name: string; email: string };

/**
 * Reads the session cookie, so call it inside a Suspense boundary (or in a
 * server action). Looked up once per render.
 */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;

  // Keeps the clock read below out of prefetch prerenders, where cookies() has
  // already resolved. Resolves at once on a real request and in actions.
  await io();

  const session = await getDb().session.findFirst({
    where: { tokenHash: sha256(token), expiresAt: { gt: new Date() } },
    select: { user: { select: { id: true, name: true, email: true } } },
  });

  return session?.user ?? null;
});

export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect(LOGIN_PATH);

  return user;
}
