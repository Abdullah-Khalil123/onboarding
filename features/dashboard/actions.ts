"use server";

import { revalidatePath } from "next/cache";

import { requireUser } from "@/features/auth/session";
import {
  addNoteSchema,
  updateStatusSchema,
  type AddNoteInput,
  type UpdateStatusInput,
} from "@/features/dashboard/schema";
import { getDb } from "@/lib/db";

export type ActionResult = { ok: true } | { ok: false; message: string };

function fail(message: string): ActionResult {
  return { ok: false, message };
}

/** Only the error's name: database messages can contain submitted data. */
function logFailure(what: string, error: unknown): void {
  console.error(what, error instanceof Error ? error.name : "unknown error");
}

export async function updateLeadStatus(
  input: UpdateStatusInput,
): Promise<ActionResult> {
  await requireUser();

  const result = updateStatusSchema.safeParse(input);

  if (!result.success) return fail("That status is not valid.");

  const { leadId, status } = result.data;

  try {
    const { count } = await getDb().lead.updateMany({
      where: { id: leadId },
      data: { status },
    });

    if (count === 0) return fail("This lead no longer exists.");
  } catch (error) {
    logFailure("Updating a lead status failed:", error);
    return fail("The status could not be saved. Try again.");
  }

  revalidatePath("/dashboard", "layout");

  return { ok: true };
}

export async function addLeadNote(input: AddNoteInput): Promise<ActionResult> {
  const user = await requireUser();

  const result = addNoteSchema.safeParse(input);

  if (!result.success) return fail("Write a note before adding it.");

  const { leadId, body } = result.data;

  try {
    await getDb().leadNote.create({
      data: { leadId, body, authorId: user.id },
      select: { id: true },
    });
  } catch (error) {
    logFailure("Adding a lead note failed:", error);
    return fail("The note could not be saved. Try again.");
  }

  revalidatePath("/dashboard", "layout");

  return { ok: true };
}
