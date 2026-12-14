import { z } from "zod";

export const REASON_MAX_LENGTH = 200;

export const labTextareaFormSchema = z.object({
  reason: z
    .string()
    .trim()
    .min(10, "Enter at least 10 characters.")
    .max(REASON_MAX_LENGTH, `Use up to ${REASON_MAX_LENGTH} characters.`),
  note: z.string().trim(),
});

export type LabTextareaFormValues = z.output<typeof labTextareaFormSchema>;
