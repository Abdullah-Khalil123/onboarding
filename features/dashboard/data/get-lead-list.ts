import "server-only";

import { requireUser } from "@/features/auth/session";
import type { ListParams } from "@/features/dashboard/list-params";
import { getDb } from "@/lib/db";
import type { Prisma } from "@/lib/generated/prisma/client";

export const PAGE_SIZE = 25;

const MIN_PHONE_DIGITS = 3;

/** Phone numbers are stored without spaces or brackets, however they are typed. */
function phoneTerm(q: string): string {
  const digits = q.replace(/\D/g, "");

  return /^[\d\s()+.-]+$/.test(q) && digits.length >= MIN_PHONE_DIGITS
    ? digits
    : q;
}

function buildWhere({ q, status }: ListParams): Prisma.LeadWhereInput {
  return {
    status,
    ...(q
      ? {
          OR: [
            { fullName: { contains: q, mode: "insensitive" } },
            { email: { contains: q, mode: "insensitive" } },
            { phone: { contains: phoneTerm(q) } },
          ],
        }
      : {}),
  };
}

export async function getLeadList(params: ListParams) {
  await requireUser();

  const db = getDb();
  const where = buildWhere(params);
  const total = await db.lead.count({ where });
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  // A page past the end, such as from an old link, shows the last one.
  const page = Math.min(params.page, pageCount);

  const leads = await db.lead.findMany({
    where,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
    select: {
      id: true,
      fullName: true,
      email: true,
      need: true,
      highlevelPlan: true,
      startTime: true,
      lastStep: true,
      completedAt: true,
      status: true,
      createdAt: true,
      booking: { select: { startsAt: true, status: true } },
    },
  });

  return { leads, total, page, pageCount };
}

export type LeadListItem = Awaited<
  ReturnType<typeof getLeadList>
>["leads"][number];
