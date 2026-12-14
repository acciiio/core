import { z } from "zod";

export const labNumberFormSchema = z.object({
  // Required: the field holds `null` while empty, so the pipe turns `null` into this message.
  quantity: z
    .number()
    .nullable()
    .pipe(
      z
        .number({ error: "Enter a quantity." })
        .int("Enter a whole number.")
        .min(1, "Enter at least 1."),
    ),
  weight: z.number().max(25_000, "Enter up to 25,000 kg.").nullable(),
  price: z.number().min(0, "Enter 0 or more.").nullable(),
});

export type LabNumberFormValues = z.output<typeof labNumberFormSchema>;
