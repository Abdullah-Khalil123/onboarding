import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

type MessageFieldProps = React.ComponentProps<typeof Textarea> & {
  error?: { message?: string };
};

export function MessageField({ error, ...textareaProps }: MessageFieldProps) {
  return (
    <Field data-invalid={Boolean(error)}>
      <FieldLabel htmlFor="message">
        Message
        <span className="font-normal text-muted-foreground">(optional)</span>
      </FieldLabel>
      <Textarea
        id="message"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "message-error" : undefined}
        {...textareaProps}
      />
      <FieldError id="message-error" errors={[error]} />
    </Field>
  );
}
