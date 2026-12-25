import {
  CalendarCheck,
  CircleX,
  Clock,
  Sparkles,
  Trophy,
  type LucideIcon,
} from "lucide-react";

import { LeadStatus } from "@/lib/generated/prisma/enums";

type StatusDetails = {
  label: string;
  icon: LucideIcon;
  variant: "default" | "secondary" | "outline";
};

export const STATUS_DETAILS: Record<LeadStatus, StatusDetails> = {
  new: { label: "New", icon: Sparkles, variant: "default" },
  booked: { label: "Booked", icon: CalendarCheck, variant: "secondary" },
  follow_up: { label: "Follow up", icon: Clock, variant: "outline" },
  won: { label: "Won", icon: Trophy, variant: "secondary" },
  lost: { label: "Lost", icon: CircleX, variant: "outline" },
};

export const LEAD_STATUSES: readonly LeadStatus[] = Object.values(LeadStatus);
