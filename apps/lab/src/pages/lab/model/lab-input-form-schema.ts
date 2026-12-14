import { z } from "zod";

export const NAME_MAX_LENGTH = 20;

export const labInputFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "이름을 입력하세요.")
    .max(NAME_MAX_LENGTH, `${NAME_MAX_LENGTH}자 이하로 입력하세요.`),
  email: z.string().trim().min(1, "이메일을 입력하세요.").pipe(z.email("이메일 형식이 아닙니다.")),
  password: z.string().min(8, "8자 이상 입력하세요."),
  memo: z.string().trim().max(50, "50자 이하로 입력하세요."),
});

export type LabInputFormValues = z.output<typeof labInputFormSchema>;
