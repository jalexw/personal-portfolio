"use client";

import { z } from "zod";
import { messageCategoryValues } from "./message-category";

export const contactFormSchema = z.strictObject({
  name: z
    .string()
    .min(2, "Name must be at least 2 letters long")
    .max(64, "Name must be under 64 characters"),
  email: z.email(),
  subject: z.enum(messageCategoryValues, {
    // Keep zod 3's "Required" message when no subject has been selected yet
    error: (issue) => (issue.input === undefined ? "Required" : undefined),
  }),
  message: z.string().max(2048, "Message must be under 2048 characters."),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export default contactFormSchema;
