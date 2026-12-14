import { z } from "zod";

export const labNumberFormSchema = z.object({
  // Required: the field holds `null` while empty, so the pipe turns `null` into this message.
  quantity: z
    .number()
    .nullable()
    .pipe(
      z
        .number({ error: "수량을 입력하세요." })
        .int("정수로 입력하세요.")
        .min(1, "1 이상이어야 합니다."),
    ),
  weight: z.number().max(25_000, "25,000kg 이하로 입력하세요.").nullable(),
  price: z.number().min(0, "0 이상이어야 합니다.").nullable(),
});

export type LabNumberFormValues = z.output<typeof labNumberFormSchema>;
