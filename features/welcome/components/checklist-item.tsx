import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { SetupTask } from "@/features/welcome/tasks";
import { cn } from "@/lib/utils";

type ChecklistItemProps = {
  task: SetupTask;
  done: boolean;
  onDoneChange: (done: boolean) => void;
};

export function ChecklistItem({
  task,
  done,
  onDoneChange,
}: ChecklistItemProps) {
  const checkboxId = `task-${task.id}`;
  const descriptionId = `${checkboxId}-description`;

  return (
    <li className="flex items-start gap-3 py-4 first:pt-0 last:pb-0">
      <Checkbox
        id={checkboxId}
        checked={done}
        onCheckedChange={(checked) => onDoneChange(checked === true)}
        aria-describedby={descriptionId}
        className="mt-0.5"
      />
      <div className="flex flex-col gap-1.5">
        <Label
          htmlFor={checkboxId}
          className={cn(
            "leading-snug transition-colors motion-reduce:transition-none",
            done && "text-muted-foreground line-through",
          )}
        >
          {task.title}
        </Label>
        <p id={descriptionId} className="text-pretty text-muted-foreground">
          {task.description}
        </p>
      </div>
    </li>
  );
}
