import { Controller, useFormContext } from "react-hook-form";

import type { OnboardingValues } from "../schema";
import { SelectField } from "./select-field";

type SelectName = "service" | "budget" | "startTime";

type ControlledSelectFieldProps<Name extends SelectName> = {
  name: Name;
  label: string;
  placeholder: string;
  options: readonly { value: OnboardingValues[Name]; label: string }[];
};

export function ControlledSelectField<Name extends SelectName>({
  name,
  ...selectProps
}: ControlledSelectFieldProps<Name>) {
  const { control, trigger } = useFormContext<OnboardingValues>();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <SelectField<OnboardingValues[SelectName]>
          {...selectProps}
          {...field}
          error={fieldState.error}
          onChange={(value) => {
            field.onChange(value);
            // "Continue" does not count as a submit, so react-hook-form would
            // otherwise leave its error showing after a choice is made.
            if (fieldState.error) void trigger(name);
          }}
        />
      )}
    />
  );
}
