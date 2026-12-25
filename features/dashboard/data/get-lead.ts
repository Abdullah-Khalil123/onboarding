import "server-only";

import { z } from "zod";

import { requireUser } from "@/features/auth/session";
import { getDb } from "@/lib/db";

/** Returns null for an unknown or malformed id. */
export async function getLead(id: string) {
  await requireUser();

  if (!z.uuid().safeParse(id).success) return null;

  return getDb().lead.findUnique({
    where: { id },
    select: {
      id: true,
      fullName: true,
      email: true,
      phone: true,
      smsConsent: true,
      smsConsentAt: true,
      need: true,
      needDetails: true,
      highlevelPlan: true,
      highlevelUsage: true,
      startTime: true,
      source: true,
      lastStep: true,
      completedAt: true,
      status: true,
      createdAt: true,
      booking: {
        select: {
          startsAt: true,
          endsAt: true,
          timeZone: true,
          status: true,
          attendanceConfirmed: true,
        },
      },
      notes: {
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        select: {
          id: true,
          body: true,
          createdAt: true,
          author: { select: { name: true } },
        },
      },
    },
  });
}

export type LeadDetail = NonNullable<Awaited<ReturnType<typeof getLead>>>;
