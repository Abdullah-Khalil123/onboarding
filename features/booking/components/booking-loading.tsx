import { StepIndicator } from "@/components/layout/step-indicator";

export function BookingLoading() {
  return (
    <div className="flex flex-col gap-6">
      <StepIndicator current="time" />
      <p role="status" className="text-center text-sm text-muted-foreground">
        Loading available times…
      </p>
    </div>
  );
}
