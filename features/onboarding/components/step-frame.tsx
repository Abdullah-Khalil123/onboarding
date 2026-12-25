import { useId } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { cn } from "@/lib/utils";

import type { Direction } from "../hooks/use-step-navigation";

export type StepFrameProps = {
  legendRef: React.Ref<HTMLLegendElement>;
  /** Unset on first load, which the page animates. */
  direction?: Direction;
  isPending: boolean;
  error: string | null;
};

type Props = StepFrameProps & {
  title: string;
  /** Shown above the title, and announced with it. */
  counter?: string;
  onSubmit: React.SubmitEventHandler<HTMLFormElement>;
  onBack?: () => void;
  children: React.ReactNode;
};

/** The form, heading, error and buttons shared by every step. */
export function StepFrame({
  title,
  counter,
  legendRef,
  direction,
  isPending,
  error,
  onSubmit,
  onBack,
  children,
}: Props) {
  const errorId = useId();

  return (
    // method="post" keeps personal data out of the URL if the form is submitted
    // before JavaScript has loaded.
    <form method="post" onSubmit={onSubmit} noValidate>
      <FieldSet
        disabled={isPending}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "min-w-0",
          direction &&
            "animate-in fade-in duration-200 motion-reduce:animate-none",
          direction === "forward" && "slide-in-from-right-4",
          direction === "back" && "slide-in-from-left-4",
        )}
      >
        <FieldLegend
          ref={legendRef}
          tabIndex={-1}
          className="w-full text-balance outline-none"
        >
          {counter && (
            <span className="mb-1 block text-sm font-normal text-muted-foreground">
              {counter}
            </span>
          )}
          {title}
        </FieldLegend>
        <FieldGroup>
          {children}
          {error && <FieldError id={errorId}>{error}</FieldError>}
          <div className="flex gap-2">
            {onBack && (
              <Button type="button" variant="outline" size="lg" onClick={onBack}>
                Back
              </Button>
            )}
            <Button type="submit" size="lg" className="flex-1">
              {isPending && <Loader2 aria-hidden className="animate-spin" />}
              {isPending ? "Saving..." : "Continue"}
            </Button>
          </div>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
