import { z } from "zod";

export const NAME_MAX_LENGTH = 20;

export const labInputFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(NAME_MAX_LENGTH, `Use up to ${NAME_MAX_LENGTH} characters.`),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .pipe(z.email("Enter a valid email address.")),
  password: z.string().min(8, "Enter at least 8 characters."),
  memo: z.string().trim().max(50, "Use up to 50 characters."),
});

export type LabInputFormValues = z.output<typeof labInputFormSchema>;
