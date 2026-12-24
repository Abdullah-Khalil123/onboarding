import { CalendarCheck, Clock, Sparkles, type LucideIcon } from "lucide-react";

import type { LeadStatus } from "@/features/leads/types";

type StatusDetails = {
  label: string;
  icon: LucideIcon;
  variant: "default" | "secondary" | "outline";
};

export const STATUS_DETAILS: Record<LeadStatus, StatusDetails> = {
  new: { label: "New", icon: Sparkles, variant: "default" },
  booked: { label: "Booked", icon: CalendarCheck, variant: "secondary" },
  "follow-up": { label: "Follow up", icon: Clock, variant: "outline" },
};
