import { z } from "zod";

export const labRadioFormSchema = z.object({
  service: z.string().min(1, "운송 방식을 선택하세요."),
  payment: z.string().min(1, "결제 방식을 선택하세요."),
});

export type LabRadioFormValues = z.output<typeof labRadioFormSchema>;
