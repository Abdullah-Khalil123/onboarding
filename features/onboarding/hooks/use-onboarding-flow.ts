import { useLayoutEffect, useState } from "react";

import { saveAnswer, saveContact } from "../actions";
import {
  getVisibleQuestions,
  isSkipped,
  QUESTIONS,
  type Answers,
} from "../questions";
import { getAnswerSchema, type ContactValues } from "../schema";
import { useSave } from "./use-save";
import { useStepNavigation, type Step } from "./use-step-navigation";

export function useOnboardingFlow() {
  const { step, direction, legendRef, goTo } = useStepNavigation();
  const { save, isPending, error, setError } = useSave();
  const [answers, setAnswers] = useState<Answers>({});
  const [isSuccess, setIsSuccess] = useState(false);

  // Next.js hides this page instead of unmounting it (cacheComponents). Reset on
  // hide, so coming back shows the form rather than redirecting again.
  useLayoutEffect(() => () => setIsSuccess(false), []);

  const questions = getVisibleQuestions(answers);
  const index = questions.findIndex((question) => question.id === step);
  const question = index === -1 ? undefined : questions[index];

  const submitContact = (values: ContactValues) => {
    save(() => saveContact(values), {
      onSaved: () => goTo(questions[0].id, "forward"),
    });
  };

  const submitAnswer = () => {
    if (!question) return;

    const input = {
      questionId: question.id,
      value: answers[question.id],
      details: question.details && answers[question.details.id],
    };
    const result = getAnswerSchema(question).safeParse(input);
    if (!result.success) return setError(result.error.issues[0].message);

    const next: Step | undefined = questions[index + 1]?.id;

    save(() => saveAnswer(input), {
      onSaved: () => {
        // Forget answers to questions that are now skipped.
        setAnswers((current) => {
          const kept = { ...current };
          for (const other of QUESTIONS) {
            if (isSkipped(other, current)) delete kept[other.id];
          }
          return kept;
        });
        if (next) goTo(next, "forward");
        else setIsSuccess(true);
      },
      onLeadMissing: () => goTo("contact", "back"),
    });
  };

  const goBack = () => {
    setError(null);
    goTo(index > 0 ? questions[index - 1].id : "contact", "back");
  };

  const setAnswer = (id: keyof Answers, value: string) => {
    setError(null);
    setAnswers((current) => ({ ...current, [id]: value }));
  };

  return {
    question,
    questionNumber: index + 1,
    questionCount: questions.length,
    answers,
    setAnswer,
    direction,
    legendRef,
    submitContact,
    submitAnswer,
    goBack,
    isPending,
    isSuccess,
    error,
  };
}
