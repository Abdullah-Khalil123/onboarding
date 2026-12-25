import "server-only";

import { requireUser } from "@/features/auth/session";
import { getDb } from "@/lib/db";
import type { LeadStatus } from "@/lib/generated/prisma/enums";

/** Counts every lead, whatever the current search and filter. */
export async function getLeadCounts() {
  await requireUser();

  const groups = await getDb().lead.groupBy({
    by: ["status"],
    _count: { _all: true },
  });

  const countOf = (status: LeadStatus) =>
    groups.find((group) => group.status === status)?._count._all ?? 0;

  return {
    all: groups.reduce((sum, group) => sum + group._count._all, 0),
    new: countOf("new"),
    booked: countOf("booked"),
    followUp: countOf("follow_up"),
  };
}

export type LeadCounts = Awaited<ReturnType<typeof getLeadCounts>>;
