import { Field, FieldDescription, FieldLabel, FieldLegend, FieldSet } from "@acciiio/ui/field";
import { RadioGroup } from "@acciiio/ui/radio-group";
import { Select } from "@acciiio/ui/select";

import { SERVICE_OPTIONS } from "../config/lab-radio-options";

export const LabRadioComparison = () => {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <FieldSet>
        <FieldLegend variant="label">RadioGroup</FieldLegend>
        <RadioGroup options={SERVICE_OPTIONS} orientation="horizontal" defaultValue="standard" />
        <FieldDescription>항목을 나란히 비교할 수 있습니다.</FieldDescription>
      </FieldSet>
      <Field>
        <FieldLabel htmlFor="radio-compare-select">Select</FieldLabel>
        <Select id="radio-compare-select" options={SERVICE_OPTIONS} defaultValue="standard" />
        <FieldDescription>선택한 항목만 보여 공간을 아낍니다.</FieldDescription>
      </Field>
    </div>
  );
};
