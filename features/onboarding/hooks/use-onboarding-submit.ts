import { useLayoutEffect, useState, useTransition } from "react";

import { submitOnboarding } from "../actions";
import type { OnboardingValues } from "../schema";

export function useOnboardingSubmit() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  // Next.js hides this page instead of unmounting it (cacheComponents). Reset on
  // hide, so coming back shows the form rather than redirecting again.
  useLayoutEffect(() => () => setIsSuccess(false), []);

  const submit = (values: OnboardingValues) => {
    setError(null);
    startTransition(async () => {
      try {
        const result = await submitOnboarding(values);
        if (result.ok) setIsSuccess(true);
        else setError(result.error);
      } catch {
        setError("Something went wrong. Check your connection and try again.");
      }
    });
  };

  return { submit, isPending, isSuccess, error };
}
