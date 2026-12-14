import { z } from "zod";

export const labAutocompleteFormSchema = z.object({
  city: z.string().min(1, "Select a region."),
  carrier: z.string(),
  regions: z.array(z.string()).min(1, "Select at least one delivery region."),
});

export type LabAutocompleteFormValues = z.output<typeof labAutocompleteFormSchema>;
