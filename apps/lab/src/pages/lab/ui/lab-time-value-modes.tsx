import { Button } from "@acciiio/ui/button";
import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";
import {
  EMPTY_TIME_RANGE,
  TimeInput,
  TimeRangeInput,
  type TimeRangeValue,
} from "@acciiio/ui/time-input";
import { type FormEvent, useState } from "react";

export const LabTimeValueModes = () => {
  const [readValue, setReadValue] = useState("");
  const [time, setTime] = useState("");
  const [shift, setShift] = useState<TimeRangeValue>(EMPTY_TIME_RANGE);

  const handleRead = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setReadValue(JSON.stringify({ time: data.get("time"), shift: data.getAll("shift") }));
  };

  return (
    <div className="grid gap-8 @3xl/examples:grid-cols-2">
      <form onSubmit={handleRead} className="flex flex-col gap-4">
        <span className="text-sm font-medium">Uncontrolled</span>
        <Field>
          <FieldLabel htmlFor="time-mode-uncontrolled">Time</FieldLabel>
          <TimeInput id="time-mode-uncontrolled" name="time" defaultValue="14:30" />
        </Field>
        <Field>
          <FieldLabel htmlFor="time-range-mode-uncontrolled">Work hours</FieldLabel>
          <TimeRangeInput
            id="time-range-mode-uncontrolled"
            name="shift"
            defaultValue={{ from: "09:00", to: "18:00" }}
          />
          <FieldDescription>getAll("shift") reads both times.</FieldDescription>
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
          <FieldLabel htmlFor="time-mode-controlled">Time</FieldLabel>
          <div className="flex gap-2 @max-sm/examples:flex-wrap">
            <TimeInput id="time-mode-controlled" value={time} onChange={setTime} />
            <Button variant="outline" onClick={() => setTime("12:00")}>
              Noon
            </Button>
            <Button variant="outline" onClick={() => setTime("")}>
              Clear
            </Button>
          </div>
          <FieldDescription>Removing the minutes from 14:30 leaves ‘14:’.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="time-range-mode-controlled">Work hours</FieldLabel>
          <div className="flex gap-2 @max-sm/examples:flex-wrap">
            <TimeRangeInput id="time-range-mode-controlled" value={shift} onChange={setShift} />
            <Button variant="outline" onClick={() => setShift(EMPTY_TIME_RANGE)}>
              Clear
            </Button>
          </div>
        </Field>
        <pre className="overflow-auto rounded-md bg-muted p-3 text-xs">
          {JSON.stringify({ time, shift }, null, 2)}
        </pre>
      </div>
    </div>
  );
};
