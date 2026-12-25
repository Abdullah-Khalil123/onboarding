import type { LeadAnswers, LeadStep } from "@/features/leads/repository";

type TextAnswerId = keyof LeadAnswers;

/** Answers the database can clear, so only these can be skipped. */
type ClearableAnswerId = {
  [Id in TextAnswerId]-?: null extends LeadAnswers[Id] ? Id : never;
}[TextAnswerId];

type Option = { value: string; label: string };

type QuestionBase = {
  /** How far the lead got, once this question is saved. */
  leadStep: LeadStep;
  title: string;
  options: readonly Option[];
  /** An optional free-text box under the choices. */
  details?: { id: ClearableAnswerId; label: string };
};

export type Question = QuestionBase &
  (
    | { id: Exclude<TextAnswerId, "needDetails">; skipWhen?: undefined }
    | {
        id: Extract<ClearableAnswerId, "highlevelUsage">;
        skipWhen: { questionId: TextAnswerId; equals: string };
      }
  );

/** The questions, in the order they are asked. */
const DEFINITIONS = [
  {
    id: "need",
    leadStep: "need",
    title: "What do you need help with most?",
    options: [
      { value: "get-clients", label: "Getting more clients" },
      { value: "onboard-clients", label: "Onboarding clients" },
      { value: "support", label: "Support for me or my clients" },
      { value: "crm", label: "Building or fixing my HighLevel CRM" },
      { value: "website", label: "A website or landing page" },
      { value: "custom-solution", label: "A custom solution" },
      { value: "other", label: "Something else" },
    ],
    details: { id: "needDetails", label: "Anything else we should know?" },
  },
  {
    id: "highlevelPlan",
    leadStep: "plan",
    title: "Which HighLevel plan are you on?",
    options: [
      { value: "starter", label: "Starter" },
      { value: "unlimited", label: "Unlimited" },
      { value: "saas-pro", label: "SaaS Pro" },
      { value: "not-sure", label: "I'm not sure" },
      { value: "none", label: "I don't use HighLevel yet" },
    ],
  },
  {
    id: "highlevelUsage",
    leadStep: "usage",
    title: "How do you use HighLevel?",
    options: [
      { value: "own-business", label: "To run my own business" },
      { value: "resell", label: "I resell it to clients" },
      { value: "both", label: "Both" },
    ],
    skipWhen: { questionId: "highlevelPlan", equals: "none" },
  },
  {
    id: "startTime",
    leadStep: "timing",
    title: "How soon do you want to start?",
    options: [
      { value: "asap", label: "As soon as possible" },
      { value: "this-week", label: "This week" },
      { value: "few-weeks", label: "In the next few weeks" },
      { value: "looking", label: "Just looking for now" },
    ],
  },
  {
    id: "source",
    leadStep: "source",
    title: "How did you hear about us?",
    options: [
      { value: "referral", label: "Friend or referral" },
      { value: "google", label: "Google" },
      { value: "youtube", label: "YouTube" },
      { value: "facebook", label: "Facebook" },
      { value: "instagram", label: "Instagram" },
      { value: "reddit", label: "Reddit" },
      { value: "ai-assistant", label: "AI assistant (such as ChatGPT or Claude)" },
      { value: "other", label: "Other" },
    ],
  },
] as const satisfies readonly Question[];

export const QUESTIONS: readonly Question[] = DEFINITIONS;

export type QuestionId = Question["id"];

export type AnswerValue<Id extends QuestionId> = Extract<
  (typeof DEFINITIONS)[number],
  { id: Id }
>["options"][number]["value"];

/** Chosen values and free text, keyed by the field they are saved to. */
export type Answers = Partial<Record<TextAnswerId, string>>;

export function isSkipped(question: Question, answers: Answers): boolean {
  const rule = question.skipWhen;
  return rule !== undefined && answers[rule.questionId] === rule.equals;
}

export function getVisibleQuestions(answers: Answers): readonly Question[] {
  return QUESTIONS.filter((question) => !isSkipped(question, answers));
}
