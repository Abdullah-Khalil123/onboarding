"use server";

import { onboardingSchema } from "./schema";

export type SubmitOnboardingResult =
  | { ok: true }
  | { ok: false; error: string };

export async function submitOnboarding(
  input: unknown,
): Promise<SubmitOnboardingResult> {
  const result = onboardingSchema.safeParse(input);

  if (!result.success) {
    return {
      ok: false,
      error: "Some details are invalid. Check the form and try again.",
    };
  }

  // TODO: Deliver `result.data` (CRM, email or database). Until then, submissions
  // are not saved or sent anywhere. Do not log personal data.

  return { ok: true };
}
