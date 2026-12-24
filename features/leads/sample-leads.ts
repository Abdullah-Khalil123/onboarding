import type { Lead } from "@/features/leads/types";

const SAMPLE_LEADS: readonly Lead[] = [
  { id: "1", name: "Sample Client 1", service: "crm", budget: "Under $1,000", start: "As soon as possible", status: "new", submittedOn: "2026-12-22" },
  { id: "2", name: "Sample Client 2", service: "web-development", budget: "$1,000 – $5,000", start: "Within a month", status: "booked", submittedOn: "2026-12-21" },
  { id: "3", name: "Sample Client 3", service: "custom-solution", budget: "$5,000 – $10,000", start: "In 1–3 months", status: "follow-up", submittedOn: "2026-12-18" },
  { id: "4", name: "Sample Client 4", service: "crm", budget: "$1,000 – $5,000", start: "As soon as possible", status: "booked", submittedOn: "2026-12-16" },
  { id: "5", name: "Sample Client 5", service: "other", budget: "Not sure yet", start: "Just exploring", status: "follow-up", submittedOn: "2026-12-14" },
  { id: "6", name: "Sample Client 6", service: "web-development", budget: "$5,000 – $10,000", start: "Within a month", status: "new", submittedOn: "2026-12-11" },
  { id: "7", name: "Sample Client 7", service: "custom-solution", budget: "$10,000+", start: "In 1–3 months", status: "new", submittedOn: "2026-12-09" },
  { id: "8", name: "Sample Client 8", service: "crm", budget: "Not sure yet", start: "Just exploring", status: "booked", submittedOn: "2026-12-04" },
];

/** Replace with a real data source, after the page is protected. */
export function getSampleLeads(): readonly Lead[] {
  return SAMPLE_LEADS;
}
