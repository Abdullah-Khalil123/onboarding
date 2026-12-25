import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

/** The client journey, in order. Shared by the form and the booking page. */
const STEPS = [
  { id: "details", label: "Your details" },
  { id: "questions", label: "Your business" },
  { id: "time", label: "Book your call" },
] as const;

export type StepId = (typeof STEPS)[number]["id"];

type StepIndicatorProps = {
  /** "done" marks every step as completed. */
  current: StepId | "done";
};

export function StepIndicator({ current }: StepIndicatorProps) {
  const currentIndex =
    current === "done"
      ? STEPS.length
      : STEPS.findIndex((step) => step.id === current);

  return (
    <nav aria-label="Progress">
      <ol className="flex items-start">
        {STEPS.map((step, index) => {
          const isCurrent = index === currentIndex;
          const isDone = index < currentIndex;

          return (
            <li
              key={step.id}
              aria-current={isCurrent ? "step" : undefined}
              className="relative flex flex-1 flex-col items-center gap-2 text-center text-xs sm:text-sm"
            >
              {index > 0 && (
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-3.5 right-[calc(50%+1.25rem)] left-[calc(-50%+1.25rem)] h-px transition-colors duration-500",
                    index <= currentIndex ? "bg-primary" : "bg-border",
                  )}
                />
              )}
              <span
                aria-hidden
                className={cn(
                  "flex size-7 items-center justify-center rounded-full border text-xs font-medium transition-colors duration-500",
                  isDone || isCurrent
                    ? "border-primary bg-primary text-primary-foreground"
                    : "text-muted-foreground",
                )}
              >
                {isDone ? <Check className="size-4" /> : index + 1}
              </span>
              <span
                className={isCurrent ? "font-medium" : "text-muted-foreground"}
              >
                {step.label}
                {isDone && <span className="sr-only"> (completed)</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
