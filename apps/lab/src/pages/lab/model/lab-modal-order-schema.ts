import { z } from "zod";

export const labModalOrderSchema = z.object({
  customer: z.string().trim().min(1, "화주를 입력하세요."),
  quantity: z
    .number()
    .nullable()
    .pipe(z.number({ error: "수량을 입력하세요." }).int().min(1, "1 이상이어야 합니다.")),
  memo: z.string().trim(),
});

export type LabModalOrderValues = z.output<typeof labModalOrderSchema>;
