import "server-only";

import { hashLeadToken } from "@/features/leads/repository";
import { getDb } from "@/lib/db";

type BookingRequest = {
  startsAt: Date;
  endsAt: Date;
  timeZone: string;
};

/**
 * Creates or replaces the lead's booking request. Returns false if there is no
 * lead for this token. The caller must have checked that the client ticked the
 * attendance box.
 */
export async function saveBookingRequest(
  token: string,
  request: BookingRequest,
): Promise<boolean> {
  const tokenHash = hashLeadToken(token);

  return getDb().$transaction(async (tx) => {
    const lead = await tx.lead.findUnique({
      where: { tokenHash },
      select: { id: true },
    });

    if (!lead) return false;

    // A new time has not been confirmed, whatever the old one was.
    const data = {
      ...request,
      status: "requested" as const,
      attendanceConfirmed: true,
    };

    await tx.booking.upsert({
      where: { leadId: lead.id },
      create: { leadId: lead.id, ...data },
      update: data,
    });

    // A won lead stays won.
    await tx.lead.updateMany({
      where: { id: lead.id, status: { not: "won" } },
      data: { status: "booked" },
    });

    return true;
  });
}
