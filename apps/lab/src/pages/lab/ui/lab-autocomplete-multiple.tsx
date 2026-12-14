import { Autocomplete, AutocompleteChip } from "@acciiio/ui/autocomplete";
import { Button } from "@acciiio/ui/button";
import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";
import { TruckIcon } from "lucide-react";
import { type FormEvent, useState } from "react";

import { CARRIER_OPTIONS, CITY_OPTIONS } from "../config/lab-autocomplete-options";

export const LabAutocompleteMultiple = () => {
  const [readValues, setReadValues] = useState<string[]>([]);
  const [controlledValues, setControlledValues] = useState<string[]>([]);

  const handleRead = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReadValues(new FormData(event.currentTarget).getAll("cities").map(String));
  };

  return (
    <div className="grid gap-6 @3xl/examples:grid-cols-2">
      <form onSubmit={handleRead}>
        <Field>
          <FieldLabel htmlFor="ac-multi-uncontrolled">Uncontrolled</FieldLabel>
          <div className="flex items-start gap-2">
            <Autocomplete
              multiple
              id="ac-multi-uncontrolled"
              name="cities"
              options={CITY_OPTIONS}
              defaultValue={["seoul", "busan"]}
            />
            <Button type="submit" variant="outline">
              Show values
            </Button>
          </div>
          <FieldDescription>
            Backspace removes the last item. Delete clears all items. Selected values{" "}
            {readValues.join(", ") || "-"}
          </FieldDescription>
        </Field>
      </form>
      <Field>
        <FieldLabel htmlFor="ac-multi-controlled">Controlled</FieldLabel>
        <Autocomplete
          multiple
          id="ac-multi-controlled"
          options={CITY_OPTIONS}
          value={controlledValues}
          onChange={setControlledValues}
        />
        <FieldDescription>Current value {JSON.stringify(controlledValues)}</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="ac-multi-custom">Carrier codes</FieldLabel>
        <Autocomplete
          multiple
          id="ac-multi-custom"
          options={CARRIER_OPTIONS}
          defaultValue={["C001", "C004"]}
          renderChip={(option) => (
            <AutocompleteChip className="bg-primary/10 text-primary">
              <TruckIcon />
              <span className="font-mono">{option.value}</span>
              {option.label}
            </AutocompleteChip>
          )}
        />
        <FieldDescription>
          Use renderChip to show the code before the carrier name.
        </FieldDescription>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="ac-multi-disabled">Disabled</FieldLabel>
        <Autocomplete
          multiple
          id="ac-multi-disabled"
          options={CITY_OPTIONS}
          defaultValue={["seoul", "incheon"]}
          disabled
        />
        <FieldDescription>Selected items cannot be removed.</FieldDescription>
      </Field>
    </div>
  );
};
