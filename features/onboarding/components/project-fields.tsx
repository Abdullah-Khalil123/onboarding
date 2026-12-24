import { useFormContext } from "react-hook-form";

import {
  BUDGET_OPTIONS,
  MESSAGE_MAX_LENGTH,
  SERVICE_OPTIONS,
  START_OPTIONS,
} from "../constants";
import type { OnboardingValues } from "../schema";
import { ControlledSelectField } from "./controlled-select-field";
import { MessageField } from "./message-field";

export function ProjectFields() {
  const {
    register,
    formState: { errors },
  } = useFormContext<OnboardingValues>();

  return (
    <>
      <ControlledSelectField
        name="service"
        label="What do you need help with?"
        placeholder="Select a service"
        options={SERVICE_OPTIONS}
      />
      <ControlledSelectField
        name="budget"
        label="Budget range"
        placeholder="Select a budget range"
        options={BUDGET_OPTIONS}
      />
      <ControlledSelectField
        name="startTime"
        label="When do you want to start?"
        placeholder="Select a timeframe"
        options={START_OPTIONS}
      />
      <MessageField
        maxLength={MESSAGE_MAX_LENGTH}
        error={errors.message}
        {...register("message")}
      />
    </>
  );
}
