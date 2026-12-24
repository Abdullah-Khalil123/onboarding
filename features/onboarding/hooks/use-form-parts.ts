import { useEffect, useRef, useState } from "react";
import type { UseFormReturn } from "react-hook-form";

import type { OnboardingValues } from "../schema";

/** Validated by "Continue" before the contact part opens. */
const PROJECT_FIELDS = ["service", "budget", "startTime", "message"] as const;

export function useFormParts({
  trigger,
  setFocus,
}: UseFormReturn<OnboardingValues>) {
  const [part, setPart] = useState<1 | 2>(1);
  const [hasChanged, setHasChanged] = useState(false);
  const pendingFocus = useRef<"service" | "fullName">(null);

  // Runs once the new part's inputs are mounted.
  useEffect(() => {
    if (!pendingFocus.current) return;
    setFocus(pendingFocus.current);
    pendingFocus.current = null;
  }, [part, setFocus]);

  const show = (next: 1 | 2) => {
    pendingFocus.current = next === 1 ? "service" : "fullName";
    setHasChanged(true);
    setPart(next);
  };

  return {
    part,
    hasChanged,
    goBack: () => show(1),
    goNext: async () => {
      if (await trigger(PROJECT_FIELDS, { shouldFocus: true })) show(2);
    },
  };
}
