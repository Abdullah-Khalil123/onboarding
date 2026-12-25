import { FormProvider, type UseFormReturn } from "react-hook-form";

import type { ContactValues } from "../schema";
import { ContactFields } from "./contact-fields";
import { StepFrame, type StepFrameProps } from "./step-frame";

type ContactStepProps = StepFrameProps & {
  /** Owned by the parent, so the details survive moving between steps. */
  form: UseFormReturn<ContactValues>;
  onContinue: (values: ContactValues) => void;
};

export function ContactStep({ form, onContinue, ...frame }: ContactStepProps) {
  return (
    <FormProvider {...form}>
      <StepFrame
        {...frame}
        title="Your contact details"
        onSubmit={(event) => void form.handleSubmit(onContinue)(event)}
      >
        <ContactFields />
      </StepFrame>
    </FormProvider>
  );
}
