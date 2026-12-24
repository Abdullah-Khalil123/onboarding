import { FieldGroup, FieldLegend, FieldSet } from "@/components/ui/field";
import { cn } from "@/lib/utils";

type FormPartProps = {
  number: 1 | 2;
  title: string;
  /** Side to slide in from. Omit on first load, which the page animates. */
  enterFrom?: "left" | "right";
  children: React.ReactNode;
};

export function FormPart({ number, title, enterFrom, children }: FormPartProps) {
  return (
    <FieldSet
      className={cn(
        enterFrom && "animate-in fade-in duration-300 motion-reduce:animate-none",
        enterFrom === "left" && "slide-in-from-left-4",
        enterFrom === "right" && "slide-in-from-right-4",
      )}
    >
      {/* In the legend so it is announced when focus moves into the part. */}
      <FieldLegend className="flex w-full items-baseline justify-between gap-2">
        {title}
        <span className="text-sm font-normal text-muted-foreground">
          Part {number} of 2
        </span>
      </FieldLegend>
      <FieldGroup>{children}</FieldGroup>
    </FieldSet>
  );
}
