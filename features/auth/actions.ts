"use server";

import { redirect } from "next/navigation";

import { getDb } from "@/lib/db";

import { DASHBOARD_PATH, LOGIN_PATH, LOGIN_WINDOW_MINUTES } from "./constants";
import { UNKNOWN_USER_HASH, verifyPassword } from "./password";
import { signInSchema } from "./schema";
import { endSession, startSession } from "./session-store";
import { clearLoginAttempts, reserveLoginAttempt } from "./throttle";

export type SignInState = {
  error: string | null;
  /** Sent back so the field stays filled in after a failed attempt. */
  email: string;
};

const WRONG_DETAILS = "Wrong email or password.";
const LOCKED = `Too many sign-in attempts for this email. Try again in up to ${LOGIN_WINDOW_MINUTES} minutes.`;
const FAILED = "We couldn't sign you in. Please try again.";

export async function signIn(
  _previous: SignInState,
  formData: FormData,
): Promise<SignInState> {
  const typedEmail = formData.get("email");
  const email = typeof typedEmail === "string" ? typedEmail : "";
  const fail = (error: string): SignInState => ({ error, email });

  const input = signInSchema.safeParse({
    email,
    password: formData.get("password"),
  });
  if (!input.success) return fail(WRONG_DETAILS);

  try {
    if (!(await reserveLoginAttempt(input.data.email))) return fail(LOCKED);

    const user = await getDb().user.findUnique({
      where: { email: input.data.email },
      select: { id: true, passwordHash: true },
    });
    const isMatch = await verifyPassword(
      input.data.password,
      user?.passwordHash ?? UNKNOWN_USER_HASH,
    );
    if (!user || !isMatch) return fail(WRONG_DETAILS);

    await clearLoginAttempts(input.data.email);
    await startSession(user.id);
  } catch {
    // Errors are not logged or returned, as they can contain personal data.
    return fail(FAILED);
  }

  // Outside the try: redirect works by throwing.
  redirect(DASHBOARD_PATH);
}

export async function signOut(): Promise<void> {
  try {
    await endSession();
  } catch {
    // The cookie is already gone; the stored session expires by itself.
  }

  redirect(LOGIN_PATH);
}
