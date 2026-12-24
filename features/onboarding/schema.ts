import { isValidPhoneNumber } from "libphonenumber-js/min";
import { z } from "zod";

import {
  BUDGET_OPTIONS,
  MESSAGE_MAX_LENGTH,
  NAME_MAX_LENGTH,
  SERVICE_OPTIONS,
  START_OPTIONS,
} from "./constants";

/** Shared by the form (client) and the server action. */
export const onboardingSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(NAME_MAX_LENGTH, `Use ${NAME_MAX_LENGTH} characters or fewer.`),
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
  phone: z
    .string({ error: "Enter your phone number." })
    .refine((value) => isValidPhoneNumber(value), "Enter a valid phone number."),
  service: z.enum(
    SERVICE_OPTIONS.map((option) => option.value),
    { error: "Choose what you need help with." },
  ),
  budget: z.enum(
    BUDGET_OPTIONS.map((option) => option.value),
    { error: "Choose a budget range." },
  ),
  startTime: z.enum(
    START_OPTIONS.map((option) => option.value),
    { error: "Choose when you want to start." },
  ),
  message: z
    .string()
    .trim()
    .max(MESSAGE_MAX_LENGTH, `Use ${MESSAGE_MAX_LENGTH} characters or fewer.`),
});

export type OnboardingValues = z.infer<typeof onboardingSchema>;
