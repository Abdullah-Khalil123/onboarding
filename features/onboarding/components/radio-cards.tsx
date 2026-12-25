import { useId } from "react";

type RadioCardsProps = {
  options: readonly { value: string; label: string }[];
  value: string | undefined;
  onChange: (value: string) => void;
};

/** Native radios styled as cards. Place inside a fieldset with a legend. */
export function RadioCards({ options, value, onChange }: RadioCardsProps) {
  const name = useId();

  return (
    <div className="flex flex-col gap-2">
      {options.map((option) => (
        <label
          key={option.value}
          className="flex cursor-pointer items-center gap-3 rounded-lg border border-input px-3 py-3 text-sm font-medium transition-colors hover:bg-muted/50 has-checked:border-primary has-checked:bg-primary/10 has-disabled:cursor-not-allowed has-disabled:opacity-50 has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="size-4 shrink-0 accent-primary outline-none"
          />
          {option.label}
        </label>
      ))}
    </div>
  );
}
