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
              값 확인
            </Button>
          </div>
          <FieldDescription>
            Backspace는 마지막 항목을, Delete는 전체를 지웁니다. 선택한 값:{" "}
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
        <FieldDescription>현재 값: {JSON.stringify(controlledValues)}</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="ac-multi-custom">운송사 코드 표시</FieldLabel>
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
        <FieldDescription>renderChip으로 운송사명 앞에 코드를 붙였습니다.</FieldDescription>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="ac-multi-disabled">비활성화</FieldLabel>
        <Autocomplete
          multiple
          id="ac-multi-disabled"
          options={CITY_OPTIONS}
          defaultValue={["seoul", "incheon"]}
          disabled
        />
        <FieldDescription>선택한 항목을 지울 수 없습니다.</FieldDescription>
      </Field>
    </div>
  );
};
