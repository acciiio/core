import { Button } from "@acciiio/ui/button";
import { FieldDescription, FieldLegend, FieldSet } from "@acciiio/ui/field";
import { RadioGroup } from "@acciiio/ui/radio-group";
import { type FormEvent, useState } from "react";

import { PERIOD_OPTIONS } from "../config/lab-radio-options";

export const LabRadioValueModes = () => {
  const [readValue, setReadValue] = useState("");
  const [period, setPeriod] = useState("");

  const handleRead = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReadValue(String(new FormData(event.currentTarget).get("period") ?? "(none)"));
  };

  return (
    <div className="grid gap-8 @3xl/examples:grid-cols-2">
      <form onSubmit={handleRead} className="flex flex-col gap-4">
        <FieldSet>
          <FieldLegend variant="label">Uncontrolled</FieldLegend>
          <RadioGroup
            name="period"
            options={PERIOD_OPTIONS}
            orientation="horizontal"
            defaultValue="month"
          />
          <FieldDescription>Value {readValue || "-"}</FieldDescription>
        </FieldSet>
        <div>
          <Button type="submit" variant="outline">
            Show values
          </Button>
        </div>
      </form>
      <div className="flex flex-col gap-4">
        <FieldSet>
          <FieldLegend variant="label">Controlled</FieldLegend>
          <RadioGroup
            options={PERIOD_OPTIONS}
            orientation="horizontal"
            value={period}
            onChange={setPeriod}
          />
          <FieldDescription>Current value {JSON.stringify(period)}</FieldDescription>
        </FieldSet>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setPeriod("week")}>
            Select week
          </Button>
          <Button variant="outline" onClick={() => setPeriod("")}>
            Clear
          </Button>
        </div>
      </div>
    </div>
  );
};
