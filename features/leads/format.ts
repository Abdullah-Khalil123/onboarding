import type { ServiceValue } from "@/features/leads/types";
import { SERVICE_OPTIONS } from "@/features/onboarding/constants";

// Fixed locale and UTC so the server and browser render the same text.
const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function formatSubmittedDate(isoDate: string): string {
  return dateFormatter.format(new Date(isoDate));
}

export function getServiceLabel(value: ServiceValue): string {
  return (
    SERVICE_OPTIONS.find((option) => option.value === value)?.label ?? value
  );
}
