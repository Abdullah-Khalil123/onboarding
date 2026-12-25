import { QUESTIONS, type QuestionId } from "@/features/onboarding/questions";
import type { BookingStatus, LeadStep } from "@/lib/generated/prisma/enums";

/** Falls back to the stored value if the option no longer exists. */
export function getAnswerLabel(questionId: QuestionId, value: string): string {
  const question = QUESTIONS.find((candidate) => candidate.id === questionId);

  return (
    question?.options.find((option) => option.value === value)?.label ?? value
  );
}

/** The last thing the lead saved before finishing or leaving. */
export const STEP_LABELS: Record<LeadStep, string> = {
  contact: "Contact details",
  need: "Need",
  plan: "HighLevel plan",
  usage: "HighLevel use",
  timing: "Start time",
  source: "How they found us",
  completed: "Completed",
};

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  requested: "Requested",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
};
