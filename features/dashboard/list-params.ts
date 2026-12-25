import { z } from "zod";

import { LeadStatus } from "@/lib/generated/prisma/enums";

export const SEARCH_MAX_LENGTH = 100;

export type SearchParams = Record<string, string | string[] | undefined>;

/** A repeated parameter counts once. */
function first(value: unknown): unknown {
  return Array.isArray(value) ? value[0] : value;
}

/** Anything invalid falls back to the default, so an edited URL still works. */
const listParamsSchema = z.object({
  q: z.preprocess(
    first,
    z.string().trim().max(SEARCH_MAX_LENGTH).catch(""),
  ),
  status: z.preprocess(first, z.enum(LeadStatus).optional().catch(undefined)),
  page: z.preprocess(
    first,
    z.coerce.number().int().min(1).max(100_000).catch(1),
  ),
});

export type ListParams = z.infer<typeof listParamsSchema>;

export function parseListParams(searchParams: SearchParams): ListParams {
  return listParamsSchema.parse(searchParams);
}

export function dashboardHref({ q, status, page }: ListParams): string {
  const query = new URLSearchParams();

  if (q) query.set("q", q);
  if (status) query.set("status", status);
  if (page > 1) query.set("page", String(page));

  return query.size > 0 ? `/dashboard?${query}` : "/dashboard";
}
