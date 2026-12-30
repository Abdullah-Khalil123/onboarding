import "server-only";

import { hashLeadToken } from "@/features/leads/repository";
import { getDb } from "@/lib/db";
import { Prisma } from "@/lib/generated/prisma/client";
import { newEventId, type BusyTime } from "@/lib/google-calendar";

type BookingRequest = {
  startsAt: Date;
  endsAt: Date;
  timeZone: string;
};

/** Returns null if there is no lead for this token. */
export async function findLeadBooking(token: string) {
  return getDb().lead.findUnique({
    where: { tokenHash: hashLeadToken(token) },
    select: {
      id: true,
      booking: { select: { startsAt: true, status: true, meetUrl: true } },
    },
  });
}

/** Includes requests that never reached Google Calendar. */
export async function getBookedTimes(from: Date, to: Date): Promise<BusyTime[]> {
  const bookings = await getDb().booking.findMany({
    where: {
      status: { not: "cancelled" },
      startsAt: { lt: to },
      endsAt: { gt: from },
    },
    select: { startsAt: true, endsAt: true },
  });

  return bookings.map(({ startsAt, endsAt }) => ({
    start: startsAt,
    end: endsAt,
  }));
}

/**
 * Creates or moves the lead's booking, as a request until its calendar event is
 * saved. Returns null if someone else has just taken the time. The caller must
 * have checked that the client ticked the attendance box.
 */
export async function reserveBooking(leadId: string, request: BookingRequest) {
  // A new time has not been confirmed, whatever the old one was.
  const data = {
    ...request,
    status: "requested" as const,
    attendanceConfirmed: true,
    // Set again once the event is saved, so having none means it needs attention.
    meetUrl: null,
  };

  try {
    return await getDb().$transaction(async (tx) => {
      const { id, googleEventId } = await tx.booking.upsert({
        where: { leadId },
        create: { leadId, ...data },
        update: data,
        select: { id: true, googleEventId: true },
      });

      // A won lead stays won.
      await tx.lead.updateMany({
        where: { id: leadId, status: { not: "won" } },
        data: { status: "booked" },
      });

      // Stored before Google is called, so a retry reuses the id. A moved
      // booking keeps its event.
      const eventId = googleEventId ?? newEventId();

      const booking = await tx.booking.update({
        where: { id },
        data: { googleEventId: eventId },
        select: {
          id: true,
          startsAt: true,
          endsAt: true,
          lead: { select: { fullName: true, email: true } },
        },
      });

      return { ...booking, eventId };
    });
  } catch (error) {
    // The database allows one active booking per start time.
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return null;
    }
    throw error;
  }
}

/** Does nothing if the booking was moved in the meantime. */
export async function confirmBooking(
  { id, startsAt }: { id: string; startsAt: Date },
  meetUrl: string | null,
): Promise<void> {
  await getDb().booking.updateMany({
    where: { id, startsAt, status: "requested" },
    data: { status: "confirmed", meetUrl },
  });
}
