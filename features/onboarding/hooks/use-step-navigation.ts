import { useEffect, useRef, useState } from "react";

import type { QuestionId } from "../questions";

export type Step = "contact" | QuestionId;
export type Direction = "forward" | "back";

export function useStepNavigation() {
  const [step, setStep] = useState<Step>("contact");
  /** Unset on first load, which the page animates. */
  const [direction, setDirection] = useState<Direction>();
  const legendRef = useRef<HTMLLegendElement>(null);
  const shouldFocus = useRef(false);

  // Runs once the new step is mounted, so it is announced.
  useEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    legendRef.current?.focus();
  }, [step]);

  const goTo = (next: Step, nextDirection: Direction) => {
    shouldFocus.current = true;
    setDirection(nextDirection);
    setStep(next);
  };

  return { step, direction, legendRef, goTo };
}
