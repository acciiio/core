import { z } from "zod";

export const REASON_MAX_LENGTH = 200;

export const labTextareaFormSchema = z.object({
  reason: z
    .string()
    .trim()
    .min(10, "10자 이상 입력하세요.")
    .max(REASON_MAX_LENGTH, `${REASON_MAX_LENGTH}자 이하로 입력하세요.`),
  note: z.string().trim(),
});

export type LabTextareaFormValues = z.output<typeof labTextareaFormSchema>;
