import { z } from "zod";

export const labSelectFormSchema = z.object({
  status: z.string().min(1, "Select a status."),
  priority: z.string(),
});

export type LabSelectFormValues = z.output<typeof labSelectFormSchema>;
