"use client";

import { unstable_rethrow } from "next/navigation";
import { useId, useOptimistic, useState, useTransition } from "react";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateLeadStatus } from "@/features/dashboard/actions";
import { LEAD_STATUSES, STATUS_DETAILS } from "@/features/dashboard/status";
import type { LeadStatus } from "@/lib/generated/prisma/enums";

type StatusControlProps = {
  leadId: string;
  status: LeadStatus;
};

export function StatusControl({ leadId, status }: StatusControlProps) {
  const id = useId();
  const [shown, setShown] = useOptimistic(status);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function change(value: string) {
    const next = LEAD_STATUSES.find((candidate) => candidate === value);
    if (!next) return;

    setError(null);
    startTransition(async () => {
      setShown(next);

      try {
        const result = await updateLeadStatus({ leadId, status: next });
        if (!result.ok) setError(result.message);
      } catch (cause) {
        // Lets the redirect to the login page through.
        unstable_rethrow(cause);
        setError("The status could not be saved. Try again.");
      }
    });
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <Label htmlFor={id}>Status</Label>
        <Select value={shown} onValueChange={change} disabled={pending}>
          <SelectTrigger id={id} className="min-w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {LEAD_STATUSES.map((option) => (
              <SelectItem key={option} value={option}>
                {STATUS_DETAILS[option].label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span role="status" className="text-sm text-muted-foreground">
          {pending && "Saving..."}
        </span>
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
