"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { StepIndicator } from "@/components/layout/step-indicator";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

import { useOnboardingFlow } from "../hooks/use-onboarding-flow";
import { contactSchema, type ContactValues } from "../schema";
import { ContactStep } from "./contact-step";
import { QuestionStep } from "./question-step";
import { SuccessPanel } from "./success-panel";

export function OnboardingFlow() {
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { fullName: "", email: "", phone: "", smsConsent: false },
  });
  const {
    question,
    questionNumber,
    questionCount,
    answers,
    setAnswer,
    submitContact,
    submitAnswer,
    goBack,
    isSuccess,
    direction,
    legendRef,
    isPending,
    error,
  } = useOnboardingFlow();
  const frame = { direction, legendRef, isPending, error };

  return (
    <>
      <StepIndicator current={question ? "questions" : "details"} />
      <Card>
        <CardContent className="flex flex-col gap-5">
          {isSuccess ? (
            <SuccessPanel />
          ) : question ? (
            <>
              {/* Decorative: the step's "Question x of y" says the same. */}
              <Progress
                aria-hidden
                value={(questionNumber / questionCount) * 100}
              />
              <QuestionStep
                key={question.id}
                {...frame}
                question={question}
                number={questionNumber}
                count={questionCount}
                answers={answers}
                onAnswer={setAnswer}
                onContinue={submitAnswer}
                onBack={goBack}
              />
            </>
          ) : (
            <ContactStep
              {...frame}
              form={form}
              onContinue={submitContact}
            />
          )}
        </CardContent>
      </Card>
    </>
  );
}
