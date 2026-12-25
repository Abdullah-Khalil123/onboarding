import "server-only";

import { createHash, randomBytes } from "node:crypto";

import { getDb } from "@/lib/db";
import { LeadStep as StoredStep } from "@/lib/generated/prisma/enums";

export type LeadContact = {
  fullName: string;
  email: string;
  phone: string;
  smsConsent: boolean;
};

export type LeadAnswers = {
  need?: string;
  needDetails?: string | null;
  highlevelPlan?: string;
  highlevelUsage?: string | null;
  startTime?: string;
  source?: string;
};

export type LeadStep =
  | "contact"
  | "need"
  | "plan"
  | "usage"
  | "timing"
  | "source"
  | "completed";

const TOKEN_BYTES = 32;

/** In journey order. */
const STEPS: LeadStep[] = Object.values(StoredStep);

export function hashLeadToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function createLead(
  contact: LeadContact,
): Promise<{ token: string }> {
  const token = randomBytes(TOKEN_BYTES).toString("base64url");
  const { fullName, email, phone, smsConsent } = contact;

  await getDb().lead.create({
    data: {
      tokenHash: hashLeadToken(token),
      fullName,
      email,
      phone,
      smsConsent,
      smsConsentAt: smsConsent ? new Date() : null,
    },
  });

  return { token };
}

/**
 * Returns false, changing nothing, if there is no lead for this token, or if the
 * lead is finished (completed, or no longer "new") and the email differs: that
 * is probably another person on the same browser, so the caller should create a
 * new lead.
 */
export async function updateLeadContact(
  token: string,
  contact: LeadContact,
): Promise<boolean> {
  const tokenHash = hashLeadToken(token);
  const { fullName, email, phone, smsConsent } = contact;

  return getDb().$transaction(async (tx) => {
    // Locks the row, so it cannot be completed between this check and the update.
    const [lead] = await tx.$queryRaw<{ email: string; finished: boolean }[]>`
      SELECT email, completed_at IS NOT NULL OR status <> 'new' AS finished
      FROM leads
      WHERE token_hash = ${tokenHash}
      FOR UPDATE
    `;

    if (!lead) return false;

    if (lead.finished && normalizeEmail(lead.email) !== normalizeEmail(email)) {
      return false;
    }

    if (smsConsent) {
      // Consent covers one number: keep its original time unless the number changes.
      // Runs before the update below so it can compare with the old number.
      await tx.lead.updateMany({
        where: {
          tokenHash,
          OR: [{ smsConsentAt: null }, { phone: { not: phone } }],
        },
        data: { smsConsentAt: new Date() },
      });
    }

    await tx.lead.update({
      where: { tokenHash },
      data: {
        fullName,
        email,
        phone,
        smsConsent,
        ...(smsConsent ? {} : { smsConsentAt: null }),
      },
    });

    return true;
  });
}

/**
 * Returns false if there is no lead for this token. Omitted answers are left
 * as they are, and `lastStep` only ever moves forwards.
 */
export async function saveLeadAnswers(
  token: string,
  answers: LeadAnswers,
  lastStep: LeadStep,
): Promise<boolean> {
  const tokenHash = hashLeadToken(token);
  // Listed one by one so no other column can be written through `answers`.
  const { need, needDetails, highlevelPlan, highlevelUsage, startTime, source } =
    answers;

  return getDb().$transaction(async (tx) => {
    const lead = await tx.lead.findUnique({
      where: { tokenHash },
      select: { id: true },
    });

    if (!lead) return false;

    await tx.lead.update({
      where: { id: lead.id },
      data: {
        need,
        needDetails,
        highlevelPlan,
        highlevelUsage,
        startTime,
        source,
      },
    });

    // The condition is part of the write, so concurrent saves cannot move it back.
    await tx.lead.updateMany({
      where: {
        id: lead.id,
        lastStep: { in: STEPS.slice(0, STEPS.indexOf(lastStep)) },
      },
      data: {
        lastStep,
        ...(lastStep === "completed" ? { completedAt: new Date() } : {}),
      },
    });

    return true;
  });
}
