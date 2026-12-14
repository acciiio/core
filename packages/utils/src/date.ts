import { lightFormat } from "date-fns/lightFormat";

// Date values are "YYYY-MM-DD" strings, not `Date` objects, so time zones never shift the day.
const DATE_VALUE_PATTERN = /^(?!0000)\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/;
const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const COMPACT_DATE_PATTERN = /^(\d{4})(\d{2})(\d{2})$/;
const SEPARATED_DATE_PATTERN = /^(\d{4})\s*[-./]\s*(\d{1,2})\s*[-./]\s*(\d{1,2})\.?$/;

/** Validate the calendar day without allocating a Date for every form or table cell. */
export const isDateValue = (value: string) => {
  if (!DATE_VALUE_PATTERN.test(value)) return false;
  const day = Number(value.slice(8));
  if (day <= 28) return true;

  const month = Number(value.slice(5, 7));
  if (month !== 2) return day <= DAYS_IN_MONTH[month - 1];
  const year = Number(value.slice(0, 4));
  return day === 29 && year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
};

/** An explicit time keeps ISO input in the local time zone, including years before 0100. */
export const toDate = (value: string) => {
  if (!isDateValue(value)) return undefined;
  const date = new Date(`${value}T00:00:00`);
  // A local time zone can skip a whole day when it changes its UTC offset.
  return date.getDate() === Number(value.slice(8)) ? date : undefined;
};

export const toDateValue = (date: Date) => lightFormat(date, "yyyy-MM-dd");

/**
 * Reads typed text as a date value ("YYYY-MM-DD"), or `null` if it is not a real date.
 * Accepts `20261016`, `2026-10-16`, `2026.10.16`, `2026/10/16`, `2026. 10. 16.`, `2026-1-5`.
 */
export const parseDateText = (text: string) => {
  const trimmed = text.trim();
  const match = COMPACT_DATE_PATTERN.exec(trimmed) ?? SEPARATED_DATE_PATTERN.exec(trimmed);
  if (!match) {
    return null;
  }
  const [, year, month, day] = match;
  const value = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  return isDateValue(value) ? value : null;
};
