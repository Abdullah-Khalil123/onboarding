"use server";

import {
  createLead,
  saveLeadAnswers,
  updateLeadContact,
  type LeadAnswers,
} from "@/features/leads/repository";
import { getLeadToken, setLeadToken } from "@/lib/lead-session";

import { QUESTIONS } from "./questions";
import { contactSchema, parseAnswer } from "./schema";

export type SaveResult =
  | { ok: true }
  | { ok: false; error: string; isLeadMissing?: boolean };

const INVALID: SaveResult = {
  ok: false,
  error: "Some details are invalid. Check them and try again.",
};

const FAILED: SaveResult = {
  ok: false,
  error: "We couldn't save that. Please try again.",
};

const LEAD_MISSING: SaveResult = {
  ok: false,
  error:
    "We couldn't find your saved details. Press Continue to save them again.",
  isLeadMissing: true,
};

export async function saveContact(input: unknown): Promise<SaveResult> {
  const result = contactSchema.safeParse(input);
  if (!result.success) return INVALID;

  try {
    const token = await getLeadToken();

    if (!token || !(await updateLeadContact(token, result.data))) {
      const lead = await createLead(result.data);
      await setLeadToken(lead.token);
    }

    return { ok: true };
  } catch {
    // Errors are not logged or returned, as they can contain personal data.
    return FAILED;
  }
}

export async function saveAnswer(input: unknown): Promise<SaveResult> {
  const answer = parseAnswer(input);
  if (!answer) return INVALID;

  const { question, value, details } = answer;
  const answers: LeadAnswers = {};
  answers[question.id] = value;
  if (question.details) answers[question.details.id] = details || null;

  // Clear answers to questions that this choice skips.
  for (const other of QUESTIONS) {
    if (
      other.skipWhen &&
      other.skipWhen.questionId === question.id &&
      other.skipWhen.equals === value
    ) {
      answers[other.id] = null;
    }
  }

  const isLast = question === QUESTIONS.at(-1);

  try {
    const token = await getLeadToken();
    if (!token) return LEAD_MISSING;

    const isSaved = await saveLeadAnswers(
      token,
      answers,
      isLast ? "completed" : question.leadStep,
    );
    return isSaved ? { ok: true } : LEAD_MISSING;
  } catch {
    return FAILED;
  }
}
