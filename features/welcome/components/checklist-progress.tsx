import { Progress } from "@/components/ui/progress";

type ChecklistProgressProps = {
  completed: number;
  total: number;
};

export function ChecklistProgress({
  completed,
  total,
}: ChecklistProgressProps) {
  const percent = (completed / total) * 100;
  const summary = `${completed} of ${total} complete`;

  return (
    <div className="flex flex-col gap-2">
      {/* The shadcn Progress keeps `value` for the bar, so ARIA is set here. */}
      <Progress
        value={percent}
        aria-label="Setup progress"
        aria-valuenow={percent}
        aria-valuetext={summary}
        className="h-2 *:data-[slot=progress-indicator]:duration-500 motion-reduce:*:data-[slot=progress-indicator]:transition-none"
      />
      <div role="status" className="flex flex-col gap-1">
        <p className="font-medium">{summary}</p>
        {completed === total && (
          <p className="text-muted-foreground animate-in fade-in slide-in-from-bottom-1 duration-500 motion-reduce:animate-none">
            All done. Thank you, that is everything on the list.
          </p>
        )}
      </div>
    </div>
  );
}
