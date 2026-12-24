import type { Country } from "react-phone-number-input";

/** Single source for the service dropdown and the schema. */
export const SERVICE_OPTIONS = [
  { value: "crm", label: "CRM services" },
  { value: "web-development", label: "Web development" },
  { value: "custom-solution", label: "Custom solution" },
  { value: "other", label: "Something else" },
] as const;

export type ServiceValue = (typeof SERVICE_OPTIONS)[number]["value"];

export const BUDGET_OPTIONS = [
  { value: "under-1k", label: "Under $1,000" },
  { value: "1k-5k", label: "$1,000 – $5,000" },
  { value: "5k-10k", label: "$5,000 – $10,000" },
  { value: "10k-plus", label: "$10,000+" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const START_OPTIONS = [
  { value: "asap", label: "As soon as possible" },
  { value: "within-month", label: "Within a month" },
  { value: "1-3-months", label: "In 1–3 months" },
  { value: "exploring", label: "Just exploring" },
] as const;

export const DEFAULT_PHONE_COUNTRY: Country = "US";

export const NAME_MAX_LENGTH = 100;
export const MESSAGE_MAX_LENGTH = 1000;

/** How long the success state shows before moving on to booking. */
export const SUCCESS_REDIRECT_DELAY_MS = 1000;
