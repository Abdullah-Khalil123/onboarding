import { z } from "zod";

import { LeadStatus } from "@/lib/generated/prisma/enums";

export const NOTE_MAX_LENGTH = 2000;

export const updateStatusSchema = z.object({
  leadId: z.uuid(),
  status: z.enum(LeadStatus),
});

export const addNoteSchema = z.object({
  leadId: z.uuid(),
  body: z.string().trim().min(1).max(NOTE_MAX_LENGTH),
});

export type UpdateStatusInput = z.input<typeof updateStatusSchema>;
export type AddNoteInput = z.input<typeof addNoteSchema>;
