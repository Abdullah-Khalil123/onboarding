import { isValidPhoneNumber } from "libphonenumber-js/min";
import { z } from "zod";

import {
  DETAILS_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  NAME_MAX_LENGTH,
} from "./constants";
import { QUESTIONS, type Question } from "./questions";

/** Shared by the form (client) and the server action. */
export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(NAME_MAX_LENGTH, `Use ${NAME_MAX_LENGTH} characters or fewer.`),
  email: z
    .string()
    .trim()
    .max(EMAIL_MAX_LENGTH, "Enter a valid email address.")
    .pipe(z.email("Enter a valid email address.")),
  phone: z
    .string({ error: "Enter your phone number." })
    .refine((value) => isValidPhoneNumber(value), "Enter a valid phone number."),
  smsConsent: z.boolean(),
});

export type ContactValues = z.infer<typeof contactSchema>;

export function getAnswerSchema(question: Question) {
  return z.object({
    value: z.enum(
      question.options.map((option) => option.value),
      { error: "Choose an option to continue." },
    ),
    details: z
      .string()
      .trim()
      .max(DETAILS_MAX_LENGTH, `Use ${DETAILS_MAX_LENGTH} characters or fewer.`)
      .optional(),
  });
}

const questionSchema = z.object({ questionId: z.string() });

/** Checks an untrusted answer against the question it claims to be for. */
export function parseAnswer(input: unknown) {
  const id = questionSchema.safeParse(input).data?.questionId;
  const question = QUESTIONS.find((candidate) => candidate.id === id);
  if (!question) return null;

  const result = getAnswerSchema(question).safeParse(input);
  return result.success ? { question, ...result.data } : null;
}
