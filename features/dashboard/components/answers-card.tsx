import {
  DetailList,
  type Detail,
} from "@/features/dashboard/components/detail-list";
import { SectionCard } from "@/features/dashboard/components/section-card";
import type { LeadDetail } from "@/features/dashboard/data/get-lead";
import { getAnswerLabel } from "@/features/dashboard/labels";
import {
  isSkipped,
  QUESTIONS,
  type Answers,
} from "@/features/onboarding/questions";

function toDetails(lead: LeadDetail): Detail[] {
  const answers: Answers = {
    need: lead.need ?? undefined,
    needDetails: lead.needDetails ?? undefined,
    highlevelPlan: lead.highlevelPlan ?? undefined,
    highlevelUsage: lead.highlevelUsage ?? undefined,
    startTime: lead.startTime ?? undefined,
    source: lead.source ?? undefined,
  };

  return QUESTIONS.flatMap((question) => {
    const value = answers[question.id];
    const unanswered = isSkipped(question, answers)
      ? "Not asked"
      : "Not answered";
    const details: Detail[] = [
      {
        label: question.title,
        value: value ? getAnswerLabel(question.id, value) : unanswered,
      },
    ];
    const extra = question.details && answers[question.details.id];

    if (question.details && extra) {
      details.push({ label: question.details.label, value: extra });
    }

    return details;
  });
}

export function AnswersCard({ lead }: { lead: LeadDetail }) {
  return (
    <SectionCard title="Answers">
      <DetailList items={toDetails(lead)} />
    </SectionCard>
  );
}
