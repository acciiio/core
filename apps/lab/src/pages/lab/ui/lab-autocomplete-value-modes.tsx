import { Autocomplete } from "@acciiio/ui/autocomplete";
import { Button } from "@acciiio/ui/button";
import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";
import { type FormEvent, useState } from "react";

import { CITY_OPTIONS } from "../config/lab-autocomplete-options";

export const LabAutocompleteValueModes = () => {
  const [readValue, setReadValue] = useState("");
  const [controlledValue, setControlledValue] = useState("");

  const handleRead = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReadValue(String(new FormData(event.currentTarget).get("city") ?? ""));
  };

  return (
    <div className="grid gap-6 @3xl/examples:grid-cols-2">
      <form onSubmit={handleRead}>
        <Field>
          <FieldLabel htmlFor="ac-mode-uncontrolled">Uncontrolled</FieldLabel>
          <div className="flex gap-2 @max-sm/examples:flex-wrap">
            <Autocomplete
              id="ac-mode-uncontrolled"
              name="city"
              options={CITY_OPTIONS}
              defaultValue="busan"
            />
            <Button type="submit" variant="outline">
              Show values
            </Button>
          </div>
          <FieldDescription>FormData value {readValue || "-"}</FieldDescription>
        </Field>
      </form>
      <Field>
        <FieldLabel htmlFor="ac-mode-controlled">Controlled</FieldLabel>
        <div className="flex gap-2 @max-sm/examples:flex-wrap">
          <Autocomplete
            id="ac-mode-controlled"
            options={CITY_OPTIONS}
            value={controlledValue}
            onChange={setControlledValue}
          />
          <Button variant="outline" onClick={() => setControlledValue("daejeon")}>
            Select Daejeon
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
