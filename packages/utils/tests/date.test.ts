import { describe, expect, it, vi } from "vitest";

import { isDateValue, parseDateText, toDate, toDateValue } from "../src/date.js";

describe("calendar dates", () => {
  it.each(["0001-01-01", "0099-02-28", "2024-02-29", "2000-02-29", "1900-03-01", "9999-12-31"])(
    "Accio! round trips %s through local time",
    (value) => {
      expect(isDateValue(value)).toBe(true);
      const date = toDate(value);
      expect(date).toBeInstanceOf(Date);
      if (date) expect(toDateValue(date)).toBe(value);
    },
  );
  it.each([
    "0000-01-01",
    "1900-02-29",
    "2100-02-29",
    "2023-02-29",
    "2024-02-30",
    "2024-00-01",
    "2024-13-01",
    "2024-01-00",
    "2024-04-31",
    "2024-12-32",
    "2024-1-1",
    " 2024-01-01",
    "2024-01-01T00:00:00Z",
    "",
  ])("Accio! rejects noncanonical %j", (value) => {
    expect(isDateValue(value)).toBe(false);
    expect(toDate(value)).toBeUndefined();
  });
  it("Accio! checks month ends across a full Gregorian leap cycle", () => {
    const failures: string[] = [];
    for (let year = 1800; year < 2200; year++) {
      for (let month = 1; month <= 12; month++) {
        const last = new Date(Date.UTC(year, month, 0)).getUTCDate();
        const prefix = `${year}-${String(month).padStart(2, "0")}-`;
        if (!isDateValue(prefix + last)) failures.push(prefix + last);
        if (isDateValue(prefix + (last + 1))) failures.push(prefix + (last + 1));
      }
    }
    expect(failures).toEqual([]);
  });
  it.each(["20260105", " 2026-1-5 ", "2026/01/05", "2026. 1. 5.", "2026.01.05"])(
    "Accio! normalizes %s",
    (text) => {
      expect(parseDateText(text)).toBe("2026-01-05");
    },
  );
  it.each(["20260229", "2026-02", "01/02/2026", "2026/13/01", "   ", "2026-05-01abc"])(
    "Accio! rejects %j",
    (text) => {
      expect(parseDateText(text)).toBeNull();
    },
  );
});
it("Accio! does not roll a skipped local date into the following day", () => {
  try {
    vi.stubEnv("TZ", "Pacific/Apia");
    expect(isDateValue("2011-12-30")).toBe(true);
    expect(toDate("2011-12-30")).toBeUndefined();
  } finally {
    vi.unstubAllEnvs();
  }
});
