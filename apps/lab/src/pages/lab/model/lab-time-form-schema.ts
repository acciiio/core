import { isTimeValue } from "@acciiio/utils/time";
import { z } from "zod";

const INVALID_TIME_MESSAGE = "올바른 시간이 아닙니다. 예: 14:30";

const timeRangeSchema = z
  .object({ from: z.string(), to: z.string() })
  .refine(({ from, to }) => from !== "" && to !== "", "시작과 종료 시간을 입력하세요.")
  .refine(({ from, to }) => isTimeValue(from) && isTimeValue(to), INVALID_TIME_MESSAGE);

// A time field holds "" when empty, "HH:mm" when it reads as a time, and the typed text
// otherwise, so the schema can tell "not entered" from "entered wrong".
export const labTimeFormSchema = z.object({
  departure: z.string().min(1, "출발 시각을 입력하세요.").refine(isTimeValue, INVALID_TIME_MESSAGE),
  arrival: z.string().refine((value) => value === "" || isTimeValue(value), INVALID_TIME_MESSAGE),
  // An end before the start means the shift ends the next day.
  shift: timeRangeSchema,
  // Loading happens within one day, so the end must come after the start.
  loadingWindow: timeRangeSchema.refine(
    ({ from, to }) => from < to,
    "종료 시간이 시작 시간보다 늦어야 합니다.",
  ),
});

export type LabTimeFormValues = z.output<typeof labTimeFormSchema>;
