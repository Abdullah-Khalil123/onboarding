import { Controller, useFormContext } from "react-hook-form";

import { NAME_MAX_LENGTH } from "../constants";
import type { OnboardingValues } from "../schema";
import { PhoneField } from "./phone-field";
import { TextField } from "./text-field";

export function ContactFields() {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<OnboardingValues>();

  return (
    <>
      <TextField
        label="Full name"
        autoComplete="name"
        maxLength={NAME_MAX_LENGTH}
        error={errors.fullName}
        {...register("fullName")}
      />
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email}
        {...register("email")}
      />
      <Controller
        control={control}
        name="phone"
        render={({ field, fieldState }) => (
          <PhoneField {...field} error={fieldState.error} />
        )}
      />
    </>
  );
}
