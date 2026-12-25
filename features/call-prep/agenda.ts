import { type LucideIcon, Milestone, Waypoints, Zap } from "lucide-react";

type AgendaItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const AGENDA_ITEMS: AgendaItem[] = [
  {
    icon: Waypoints,
    title: "Your setup today",
    description:
      "How you use HighLevel at the moment, and the parts that slow you down.",
  },
  {
    icon: Zap,
    title: "Work we could take on",
    description:
      "Where onboarding, support or automation could take tasks off your team.",
  },
  {
    icon: Milestone,
    title: "A clear next step",
    description: "What to do after the call, including scope and timeline.",
  },
];
