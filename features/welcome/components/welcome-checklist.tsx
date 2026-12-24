"use client";

import { useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { ChecklistItem } from "@/features/welcome/components/checklist-item";
import { ChecklistProgress } from "@/features/welcome/components/checklist-progress";
import { SETUP_TASKS, type SetupTaskId } from "@/features/welcome/tasks";

export function WelcomeChecklist() {
  const [completed, setCompleted] = useState<ReadonlySet<SetupTaskId>>(
    () => new Set(),
  );

  function setTaskDone(id: SetupTaskId, done: boolean) {
    setCompleted((current) => {
      const next = new Set(current);
      if (done) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  }

  return (
    <Card>
      <CardContent className="flex flex-col gap-6">
        <ChecklistProgress
          completed={completed.size}
          total={SETUP_TASKS.length}
        />
        <ul className="flex flex-col divide-y">
          {SETUP_TASKS.map((task) => (
            <ChecklistItem
              key={task.id}
              task={task}
              done={completed.has(task.id)}
              onDoneChange={(done) => setTaskDone(task.id, done)}
            />
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
