"use client";

import { unstable_rethrow } from "next/navigation";
import { useId, useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { addLeadNote } from "@/features/dashboard/actions";
import { NOTE_MAX_LENGTH } from "@/features/dashboard/schema";

export function NoteForm({ leadId }: { leadId: string }) {
  const id = useId();
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    startTransition(async () => {
      try {
        const result = await addLeadNote({ leadId, body });

        // A failed note stays in the box, so it is not lost.
        if (result.ok) setBody("");
        else setError(result.message);
      } catch (cause) {
        // Lets the redirect to the login page through.
        unstable_rethrow(cause);
        setError("The note could not be saved. Try again.");
      }
    });
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-2">
      <Label htmlFor={id}>New note</Label>
      <Textarea
        id={id}
        value={body}
        onChange={(event) => setBody(event.target.value)}
        maxLength={NOTE_MAX_LENGTH}
        readOnly={pending}
        required
      />
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <Button
        type="submit"
        size="lg"
        className="self-start"
        disabled={pending || body.trim() === ""}
      >
        {pending ? "Adding..." : "Add note"}
      </Button>
    </form>
  );
}
