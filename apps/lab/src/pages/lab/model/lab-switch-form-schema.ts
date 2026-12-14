import { z } from "zod";

export const labSwitchFormSchema = z.object({
  autoDispatch: z.boolean(),
  notifyDelay: z.boolean(),
  shareLocation: z.boolean(),
});

export type LabSwitchFormValues = z.output<typeof labSwitchFormSchema>;
