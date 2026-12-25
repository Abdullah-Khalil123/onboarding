import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";

import { SMS_CONSENT_LABEL } from "../constants";

type ConsentFieldProps = {
  name: string;
  value: boolean;
  onChange: (value: boolean) => void;
  onBlur: () => void;
  ref: React.Ref<HTMLButtonElement>;
};

/** Optional text message consent. Never pre-ticked or required. */
export function ConsentField({ value, onChange, ...field }: ConsentFieldProps) {
  return (
    <Field orientation="horizontal" className="items-start">
      <Checkbox
        {...field}
        id={field.name}
        className="mt-0.5"
        checked={value}
        onCheckedChange={(checked) => onChange(checked === true)}
      />
      <FieldLabel
        htmlFor={field.name}
        className="font-normal text-muted-foreground"
      >
        {SMS_CONSENT_LABEL}
      </FieldLabel>
    </Field>
  );
}
