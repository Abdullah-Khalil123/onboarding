import { useState, useTransition } from "react";

import type { SaveResult } from "../actions";

type SaveHandlers = {
  onSaved: () => void;
  onLeadMissing?: () => void;
};

/** Runs a save action, tracking its pending and error state. */
export function useSave() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const save = (
    action: () => Promise<SaveResult>,
    { onSaved, onLeadMissing }: SaveHandlers,
  ) => {
    setError(null);
    startTransition(async () => {
      let result: SaveResult;
      try {
        result = await action();
      } catch {
        result = {
          ok: false,
          error: "Something went wrong. Check your connection and try again.",
        };
      }

      // Updates after an await need their own transition, so that the next
      // step appears together with the end of the pending state.
      startTransition(() => {
        if (result.ok) return onSaved();
        if (result.isLeadMissing) onLeadMissing?.();
        setError(result.error);
      });
    });
  };

  return { save, isPending, error, setError };
}
