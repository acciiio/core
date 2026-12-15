"use client";

import { DateRangeInput } from "@acciiio/ui/date-input";
import { toDateValue } from "@acciiio/utils/date";

export const LabExampleDates = () => {
  const range = (days: number) => {
    const to = new Date();
    const from = new Date(to);
    from.setDate(to.getDate() - days + 1);
    return { from: toDateValue(from), to: toDateValue(to) };
  };
  return (
    <DateRangeInput
      aria-label="Start date"
      presets={[
        { label: "Today", range: () => range(1) },
        { label: "Last 7 days", range: () => range(7) },
        { label: "This month", range: () => range(new Date().getDate()) },
      ]}
    />
  );
};
