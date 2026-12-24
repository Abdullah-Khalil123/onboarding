import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SelectFieldProps<Value extends string> = {
  name: string;
  label: string;
  placeholder: string;
  options: readonly { value: Value; label: string }[];
  value: Value | undefined;
  onChange: (value: Value) => void;
  onBlur: () => void;
  ref: React.Ref<HTMLButtonElement>;
  error?: { message?: string };
};

export function SelectField<Value extends string>({
  name,
  label,
  placeholder,
  options,
  value,
  onChange,
  onBlur,
  ref,
  error,
}: SelectFieldProps<Value>) {
  const errorId = `${name}-error`;

  // Radix reports plain strings. Matching against the options narrows the type
  // and ignores the empty value its hidden native select can emit.
  const handleValueChange = (next: string) => {
    const option = options.find((candidate) => candidate.value === next);
    if (option) onChange(option.value);
  };

  return (
    <Field data-invalid={Boolean(error)}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Select name={name} value={value ?? ""} onValueChange={handleValueChange}>
        <SelectTrigger
          ref={ref}
          id={name}
          className="w-full"
          onBlur={onBlur}
          aria-required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent position="popper">
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldError id={errorId} errors={[error]} />
    </Field>
  );
}
