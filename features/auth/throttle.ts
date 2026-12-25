import "server-only";

import { getDb } from "@/lib/db";

import { LOGIN_WINDOW_MINUTES, MAX_LOGIN_FAILURES } from "./constants";
import { sha256 } from "./token";

function windowCutoff(now: Date): Date {
  return new Date(now.getTime() - LOGIN_WINDOW_MINUTES * 60 * 1000);
}

/**
 * Counts an attempt before the password is checked, in one statement, so that
 * parallel requests cannot get more than the limit. Returns false once the
 * limit is used up. A successful sign-in clears the count.
 */
export async function reserveLoginAttempt(email: string): Promise<boolean> {
  const now = new Date();
  const cutoff = windowCutoff(now);

  const [row] = await getDb().$queryRaw<{ attempts: number }[]>`
    INSERT INTO login_throttles AS t (email_hash, attempts, window_started_at)
    VALUES (${sha256(email)}, 1, ${now})
    ON CONFLICT (email_hash) DO UPDATE SET
      attempts = CASE
        WHEN t.window_started_at <= ${cutoff} THEN 1
        ELSE t.attempts + 1
      END,
      window_started_at = CASE
        WHEN t.window_started_at <= ${cutoff} THEN EXCLUDED.window_started_at
        ELSE t.window_started_at
      END
    RETURNING attempts
  `;

  return row.attempts <= MAX_LOGIN_FAILURES;
}

/** Also drops every finished window, so the table does not grow for ever. */
export async function clearLoginAttempts(email: string): Promise<void> {
  await getDb().loginThrottle.deleteMany({
    where: {
      OR: [
        { emailHash: sha256(email) },
        { windowStartedAt: { lte: windowCutoff(new Date()) } },
      ],
    },
  });
}
