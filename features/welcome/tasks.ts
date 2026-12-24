/** Setup tasks a new client works through, in the suggested order. */
export const SETUP_TASKS = [
  {
    id: "brand",
    title: "Share your logo and brand colours",
    description:
      "Send the logo files you have, plus colour codes or a brand guide if there is one.",
  },
  {
    id: "access",
    title: "Give access to your current tools",
    description:
      "Invite us to your CRM, website and domain accounts. Never send passwords by email or chat.",
  },
  {
    id: "questionnaire",
    title: "Complete the project questionnaire",
    description: "Tell us about your goals, your customers and how you work.",
  },
  {
    id: "plan",
    title: "Approve the project plan",
    description: "Review the scope and steps, and ask for any changes.",
  },
  {
    id: "kickoff",
    title: "Book the kickoff call",
    description: "Pick a time to go through the plan together.",
  },
] as const;

export type SetupTask = (typeof SETUP_TASKS)[number];
export type SetupTaskId = SetupTask["id"];
