import PhoneInput from "react-phone-number-input";
import flags from "react-phone-number-input/flags";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { DEFAULT_PHONE_COUNTRY } from "../constants";
import { PhoneCountrySelect } from "./phone-country-select";

type PhoneFieldProps = {
  name: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  ref: React.Ref<HTMLInputElement>;
  error?: { message?: string };
};

export function PhoneField({ onChange, error, ref, ...field }: PhoneFieldProps) {
  const errorId = `${field.name}-error`;

  return (
    <Field data-invalid={Boolean(error)}>
      <FieldLabel htmlFor={field.name}>Phone</FieldLabel>
      <PhoneInput
        {...field}
        // The library types its ref for the class instance, but forwards it
        // to the number input.
        ref={ref as React.Ref<never>}
        id={field.name}
        className="flex gap-2"
        // Bundled SVG flags, so no images are loaded from a third party.
        flags={flags}
        defaultCountry={DEFAULT_PHONE_COUNTRY}
        addInternationalOption={false}
        countrySelectComponent={PhoneCountrySelect}
        inputComponent={Input}
        autoComplete="tel"
        aria-required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(value) => onChange(value ?? "")}
      />
      <FieldError id={errorId} errors={[error]} />
    </Field>
  );
}
