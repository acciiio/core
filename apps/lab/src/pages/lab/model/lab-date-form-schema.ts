import { isDateValue } from "@acciiio/utils/date";
import { z } from "zod";

const INVALID_DATE_MESSAGE = "올바른 날짜가 아닙니다. 예: 2026-10-16";

// A date field holds "" when empty, "YYYY-MM-DD" when it reads as a date, and the typed text
// otherwise, so the schema can tell "not entered" from "entered wrong".
export const labDateFormSchema = z.object({
  shipDate: z.string().min(1, "출고일을 입력하세요.").refine(isDateValue, INVALID_DATE_MESSAGE),
  dueDate: z.string().refine((value) => value === "" || isDateValue(value), INVALID_DATE_MESSAGE),
  // Checks run in order and the first failing message is shown.
  period: z
    .object({ from: z.string(), to: z.string() })
    .refine(({ from, to }) => from !== "" && to !== "", "기간을 입력하세요.")
    .refine(({ from, to }) => isDateValue(from) && isDateValue(to), INVALID_DATE_MESSAGE)
    .refine(({ from, to }) => from <= to, "종료일이 시작일보다 빠릅니다."),
});

export type LabDateFormValues = z.output<typeof labDateFormSchema>;
