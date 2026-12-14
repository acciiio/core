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
        <FieldDescription>Compare options side by side.</FieldDescription>
      </FieldSet>
      <Field>
        <FieldLabel htmlFor="radio-compare-select">Select</FieldLabel>
        <Select id="radio-compare-select" options={SERVICE_OPTIONS} defaultValue="standard" />
        <FieldDescription>Save space by showing only the selected item.</FieldDescription>
      </Field>
    </div>
  );
};
