import { isDateValue } from "@acciiio/utils/date";
import { z } from "zod";

const INVALID_DATE_MESSAGE = "Enter a valid date, such as 2026-10-16.";

// A date field holds "" when empty, "YYYY-MM-DD" when it reads as a date, and the typed text
// otherwise, so the schema can tell "not entered" from "entered wrong".
export const labDateFormSchema = z.object({
  shipDate: z.string().min(1, "Enter a shipping date.").refine(isDateValue, INVALID_DATE_MESSAGE),
  dueDate: z.string().refine((value) => value === "" || isDateValue(value), INVALID_DATE_MESSAGE),
  // Checks run in order and the first failing message is shown.
  period: z
    .object({ from: z.string(), to: z.string() })
    .refine(({ from, to }) => from !== "" && to !== "", "Enter a date range.")
    .refine(({ from, to }) => isDateValue(from) && isDateValue(to), INVALID_DATE_MESSAGE)
    .refine(({ from, to }) => from <= to, "The end date cannot precede the start date."),
});

export type LabDateFormValues = z.output<typeof labDateFormSchema>;
