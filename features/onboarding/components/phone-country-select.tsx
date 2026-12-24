import { ChevronDown } from "lucide-react";
import { getCountryCallingCode, type Country } from "react-phone-number-input";

type PhoneCountrySelectProps = {
  value?: Country;
  options: { value: Country; label: string }[];
  onChange: (value: Country) => void;
  onFocus?: React.FocusEventHandler<HTMLSelectElement>;
  onBlur?: React.FocusEventHandler<HTMLSelectElement>;
  disabled?: boolean;
  readOnly?: boolean;
  iconComponent: React.ElementType<{ country: Country; label: string }>;
};

/** A native select (good on mobile) laid invisibly over a flag and dial code. */
export function PhoneCountrySelect({
  value,
  options,
  onChange,
  onFocus,
  onBlur,
  disabled,
  readOnly,
  iconComponent: Flag,
}: PhoneCountrySelectProps) {
  const selected = options.find((option) => option.value === value);

  return (
    <div className="relative flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-input px-2.5 text-sm focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-input/30">
      <select
        aria-label="Phone country code"
        className="absolute inset-0 w-full cursor-pointer opacity-0"
        value={value}
        onChange={(event) => onChange(event.target.value as Country)}
        onFocus={onFocus}
        onBlur={onBlur}
        disabled={disabled || readOnly}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label} (+{getCountryCallingCode(option.value)})
          </option>
        ))}
      </select>
      {selected && (
        <>
          <span aria-hidden className="h-4 w-6 overflow-hidden *:size-full [&_svg]:size-full">
            <Flag country={selected.value} label={selected.label} />
          </span>
          <span aria-hidden>+{getCountryCallingCode(selected.value)}</span>
        </>
      )}
      <ChevronDown aria-hidden className="size-4 text-muted-foreground" />
    </div>
  );
}
