import { z } from "zod";

export const labRadioFormSchema = z.object({
  service: z.string().min(1, "Select a shipping method."),
  payment: z.string().min(1, "Select a payment method."),
});

export type LabRadioFormValues = z.output<typeof labRadioFormSchema>;
