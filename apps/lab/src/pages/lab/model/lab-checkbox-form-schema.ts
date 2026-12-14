import { z } from "zod";

export const labCheckboxFormSchema = z.object({
  // Starts as `false`, so the input type stays boolean and only `true` passes.
  agree: z.boolean().pipe(z.literal(true, { error: "약관에 동의해야 합니다." })),
  channels: z.array(z.string()).min(1, "알림 수단을 하나 이상 고르세요."),
  cargo: z.array(z.string()),
  saveAsDefault: z.boolean(),
});

export type LabCheckboxFormValues = z.output<typeof labCheckboxFormSchema>;
