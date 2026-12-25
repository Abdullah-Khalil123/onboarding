import type { Answers, Question } from "../questions";
import { DetailsField } from "./details-field";
import { RadioCards } from "./radio-cards";
import { StepFrame, type StepFrameProps } from "./step-frame";

type QuestionStepProps = StepFrameProps & {
  question: Question;
  number: number;
  count: number;
  answers: Answers;
  onAnswer: (id: keyof Answers, value: string) => void;
  onContinue: () => void;
  onBack: () => void;
};

export function QuestionStep({
  question,
  number,
  count,
  answers,
  onAnswer,
  onContinue,
  ...frame
}: QuestionStepProps) {
  const { details } = question;

  return (
    <StepFrame
      {...frame}
      title={question.title}
      counter={`Question ${number} of ${count}`}
      onSubmit={(event) => {
        event.preventDefault();
        onContinue();
      }}
    >
      <RadioCards
        options={question.options}
        value={answers[question.id]}
        onChange={(value) => onAnswer(question.id, value)}
      />
      {details && (
        <DetailsField
          label={details.label}
          value={answers[details.id] ?? ""}
          onChange={(value) => onAnswer(details.id, value)}
        />
      )}
    </StepFrame>
  );
}
