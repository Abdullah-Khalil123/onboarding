"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";

import { useFormParts } from "../hooks/use-form-parts";
import { useOnboardingSubmit } from "../hooks/use-onboarding-submit";
import { onboardingSchema, type OnboardingValues } from "../schema";
import { ContactFields } from "./contact-fields";
import { FormPart } from "./form-part";
import { ProjectFields } from "./project-fields";
import { SuccessPanel } from "./success-panel";

export function OnboardingForm() {
  const form = useForm<OnboardingValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: { fullName: "", email: "", phone: "", message: "" },
  });
  const { part, hasChanged, goNext, goBack } = useFormParts(form);
  const { submit, isPending, isSuccess, error } = useOnboardingSubmit();

  if (isSuccess) return <SuccessPanel />;

  // Both parts submit the form, so Enter behaves like the primary button.
  const onSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    if (part === 2) return void form.handleSubmit(submit)(event);
    event.preventDefault();
    void goNext();
  };

  return (
    <FormProvider {...form}>
      {/* method="post" keeps personal data out of the URL if the form is
          submitted before JavaScript has loaded. */}
      <form method="post" onSubmit={onSubmit} noValidate>
        {part === 1 ? (
          <FormPart
            key="project"
            number={1}
            title="Your project"
            enterFrom={hasChanged ? "left" : undefined}
          >
            <ProjectFields />
            <Button type="submit" size="lg">
              Continue
            </Button>
          </FormPart>
        ) : (
          <FormPart
            key="contact"
            number={2}
            title="Contact details"
            enterFrom="right"
          >
            <ContactFields />
            {error && <FieldError>{error}</FieldError>}
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={goBack}
                disabled={isPending}
              >
                Back
              </Button>
              <Button
                type="submit"
                size="lg"
                className="flex-1"
                disabled={isPending}
              >
                {isPending && <Loader2 aria-hidden className="animate-spin" />}
                {isPending ? "Submitting..." : "Continue to booking"}
              </Button>
            </div>
          </FormPart>
        )}
      </form>
    </FormProvider>
  );
}
