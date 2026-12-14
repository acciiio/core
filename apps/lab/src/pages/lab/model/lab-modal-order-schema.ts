import { z } from "zod";

export const labModalOrderSchema = z.object({
  customer: z.string().trim().min(1, "Enter the shipper’s name."),
  quantity: z
    .number()
    .nullable()
    .pipe(z.number({ error: "Enter a quantity." }).int().min(1, "Enter at least 1.")),
  memo: z.string().trim(),
});

export type LabModalOrderValues = z.output<typeof labModalOrderSchema>;
