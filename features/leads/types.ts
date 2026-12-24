import type { SERVICE_OPTIONS } from "@/features/onboarding/constants";

export const LEAD_STATUSES = ["new", "booked", "follow-up"] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export type ServiceValue = (typeof SERVICE_OPTIONS)[number]["value"];

export type Lead = {
  id: string;
  name: string;
  service: ServiceValue;
  budget: string;
  start: string;
  status: LeadStatus;
  /** Calendar date as YYYY-MM-DD. */
  submittedOn: string;
};
