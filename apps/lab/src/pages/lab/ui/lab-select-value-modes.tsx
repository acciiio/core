import { Button } from "@acciiio/ui/button";
import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";
import { Select } from "@acciiio/ui/select";
import { type FormEvent, useState } from "react";

import { STATUS_OPTIONS } from "../config/lab-select-options";

export const LabSelectValueModes = () => {
  const [readValue, setReadValue] = useState("");
  const [controlledValue, setControlledValue] = useState("");

  const handleRead = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReadValue(String(new FormData(event.currentTarget).get("status") ?? ""));
  };

  return (
    <div className="grid gap-6 @3xl/examples:grid-cols-2">
      <form onSubmit={handleRead}>
        <Field>
          <FieldLabel htmlFor="select-mode-uncontrolled">Uncontrolled</FieldLabel>
          <div className="flex gap-2 @max-sm/examples:flex-wrap">
            <Select
              id="select-mode-uncontrolled"
              name="status"
              options={STATUS_OPTIONS}
              defaultValue="dispatched"
            />
            <Button type="submit" variant="outline">
              Show values
            </Button>
          </div>
          <FieldDescription>FormData value {readValue || "-"}</FieldDescription>
        </Field>
      </form>
      <Field>
        <FieldLabel htmlFor="select-mode-controlled">Controlled</FieldLabel>
        <div className="flex gap-2 @max-sm/examples:flex-wrap">
          <Select
            id="select-mode-controlled"
            options={STATUS_OPTIONS}
            value={controlledValue}
            onChange={setControlledValue}
          />
          <Button variant="outline" onClick={() => setControlledValue("delivered")}>
            Select completed
          </Button>
          <Button variant="outline" onClick={() => setControlledValue("")}>
            Clear
          </Button>
        </div>
        <FieldDescription>Current value {controlledValue || "-"}</FieldDescription>
      </Field>
    </div>
  );
};
