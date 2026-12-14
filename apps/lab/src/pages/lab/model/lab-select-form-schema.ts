import { z } from "zod";

export const labSelectFormSchema = z.object({
  status: z.string().min(1, "상태를 선택하세요."),
  priority: z.string(),
});

export type LabSelectFormValues = z.output<typeof labSelectFormSchema>;
