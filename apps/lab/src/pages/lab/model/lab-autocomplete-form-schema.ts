import { z } from "zod";

export const labAutocompleteFormSchema = z.object({
  city: z.string().min(1, "지역을 선택하세요."),
  carrier: z.string(),
  regions: z.array(z.string()).min(1, "배송 지역을 하나 이상 선택하세요."),
});

export type LabAutocompleteFormValues = z.output<typeof labAutocompleteFormSchema>;
