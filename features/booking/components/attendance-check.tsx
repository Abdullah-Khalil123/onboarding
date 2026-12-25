import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";

type AttendanceCheckProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
};

export function AttendanceCheck({
  checked,
  onCheckedChange,
}: AttendanceCheckProps) {
  return (
    <Field orientation="horizontal">
      <Checkbox
        id="attending"
        required
        checked={checked}
        onCheckedChange={(value) => onCheckedChange(value === true)}
      />
      <FieldLabel htmlFor="attending" className="font-normal">
        I&apos;ll be there, along with anyone who helps decide.
      </FieldLabel>
    </Field>
  );
}
