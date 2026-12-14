import { Button } from "@acciiio/ui/button";
import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";
import { NumberInput } from "@acciiio/ui/number-input";
import { type FormEvent, useState } from "react";

export const LabNumberValueModes = () => {
  const [readValue, setReadValue] = useState("");
  const [controlledValue, setControlledValue] = useState<number | null>(null);

  const handleRead = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReadValue(String(new FormData(event.currentTarget).get("amount") ?? ""));
  };

  return (
    <div className="grid gap-6 @3xl/examples:grid-cols-2">
      <form onSubmit={handleRead}>
        <Field>
          <FieldLabel htmlFor="num-mode-uncontrolled">Uncontrolled</FieldLabel>
          <div className="flex gap-2 @max-sm/examples:flex-wrap">
            <NumberInput
              id="num-mode-uncontrolled"
              name="amount"
              defaultValue={1234567}
              suffix="KRW"
            />
            <Button type="submit" variant="outline">
              Show values
            </Button>
          </div>
          <FieldDescription>Value without commas {readValue || "-"}</FieldDescription>
        </Field>
      </form>
      <Field>
        <FieldLabel htmlFor="num-mode-controlled">Controlled</FieldLabel>
        <div className="flex gap-2 @max-sm/examples:flex-wrap">
          <NumberInput
            id="num-mode-controlled"
            value={controlledValue}
            onChange={setControlledValue}
            suffix="kg"
          />
          <Button variant="outline" onClick={() => setControlledValue(1000)}>
            Set to 1,000
          </Button>
          <Button variant="outline" onClick={() => setControlledValue(null)}>
            Clear
          </Button>
        </div>
        <FieldDescription>
          Current value {controlledValue === null ? "null" : `${controlledValue} (number)`}
        </FieldDescription>
      </Field>
    </div>
  );
};
