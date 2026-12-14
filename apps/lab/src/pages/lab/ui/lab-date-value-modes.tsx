import { Button } from "@acciiio/ui/button";
import {
  DateInput,
  DateRangeInput,
  type DateRangeValue,
  EMPTY_DATE_RANGE,
} from "@acciiio/ui/date-input";
import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";
import { type FormEvent, useState } from "react";

export const LabDateValueModes = () => {
  const [readValue, setReadValue] = useState("");
  const [date, setDate] = useState("");
  const [period, setPeriod] = useState<DateRangeValue>(EMPTY_DATE_RANGE);

  const handleRead = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setReadValue(JSON.stringify({ date: data.get("date"), period: data.getAll("period") }));
  };

  return (
    <div className="grid gap-8 @3xl/examples:grid-cols-2">
      <form onSubmit={handleRead} className="flex flex-col gap-4">
        <span className="text-sm font-medium">Uncontrolled</span>
        <Field>
          <FieldLabel htmlFor="date-mode-uncontrolled">Date</FieldLabel>
          <DateInput id="date-mode-uncontrolled" name="date" defaultValue="2026-10-16" />
        </Field>
        <Field>
          <FieldLabel htmlFor="date-range-mode-uncontrolled">Date range</FieldLabel>
          <DateRangeInput
            id="date-range-mode-uncontrolled"
            name="period"
            defaultValue={{ from: "2026-10-01", to: "2026-10-31" }}
          />
          <FieldDescription>getAll("period") reads both dates.</FieldDescription>
        </Field>
        <div>
          <Button type="submit" variant="outline">
            Show values
          </Button>
        </div>
        <pre className="overflow-auto rounded-md bg-muted p-3 text-xs">{readValue || "-"}</pre>
      </form>
      <div className="flex flex-col gap-4">
        <span className="text-sm font-medium">Controlled</span>
        <Field>
          <FieldLabel htmlFor="date-mode-controlled">Date</FieldLabel>
          <div className="flex gap-2 @max-sm/examples:flex-wrap">
            <DateInput id="date-mode-controlled" value={date} onChange={setDate} />
            <Button variant="outline" onClick={() => setDate("2026-12-25")}>
              December 25
            </Button>
            <Button variant="outline" onClick={() => setDate("")}>
              Clear
            </Button>
          </div>
        </Field>
        <Field>
          <FieldLabel htmlFor="date-range-mode-controlled">Date range</FieldLabel>
          <div className="flex gap-2 @max-sm/examples:flex-wrap">
            <DateRangeInput id="date-range-mode-controlled" value={period} onChange={setPeriod} />
            <Button variant="outline" onClick={() => setPeriod(EMPTY_DATE_RANGE)}>
              Clear
            </Button>
          </div>
          <FieldDescription>Removing the month from 2026-10-16 leaves 2026--16.</FieldDescription>
        </Field>
        <pre className="overflow-auto rounded-md bg-muted p-3 text-xs">
          {JSON.stringify({ date, period }, null, 2)}
        </pre>
      </div>
    </div>
  );
};
