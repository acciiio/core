import { isTimeValue } from "@acciiio/utils/time";
import { z } from "zod";

const INVALID_TIME_MESSAGE = "Enter a valid time, such as 14:30.";

const timeRangeSchema = z
  .object({ from: z.string(), to: z.string() })
  .refine(({ from, to }) => from !== "" && to !== "", "Enter a start and end time.")
  .refine(({ from, to }) => isTimeValue(from) && isTimeValue(to), INVALID_TIME_MESSAGE);

// A time field holds "" when empty, "HH:mm" when it reads as a time, and the typed text
// otherwise, so the schema can tell "not entered" from "entered wrong".
export const labTimeFormSchema = z.object({
  departure: z.string().min(1, "Enter a departure time.").refine(isTimeValue, INVALID_TIME_MESSAGE),
  arrival: z.string().refine((value) => value === "" || isTimeValue(value), INVALID_TIME_MESSAGE),
  // An end before the start means the shift ends the next day.
  shift: timeRangeSchema,
  // Loading happens within one day, so the end must come after the start.
  loadingWindow: timeRangeSchema.refine(
    ({ from, to }) => from < to,
    "The end time must be later than the start time.",
  ),
});

export type LabTimeFormValues = z.output<typeof labTimeFormSchema>;
