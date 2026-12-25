import { useId } from "react";

import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

import { DETAILS_MAX_LENGTH } from "../constants";

type DetailsFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export function DetailsField({ label, value, onChange }: DetailsFieldProps) {
  const id = useId();

  return (
    <Field>
      <FieldLabel htmlFor={id}>
        {label}
        <span className="font-normal text-muted-foreground">(optional)</span>
      </FieldLabel>
      <Textarea
        id={id}
        maxLength={DETAILS_MAX_LENGTH}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </Field>
  );
}
