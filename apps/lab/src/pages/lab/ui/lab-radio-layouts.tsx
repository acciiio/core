import { FieldDescription, FieldLegend, FieldSet } from "@acciiio/ui/field";
import { RadioGroup } from "@acciiio/ui/radio-group";

import { PERIOD_OPTIONS, SERVICE_OPTIONS } from "../config/lab-radio-options";

export const LabRadioLayouts = () => {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <FieldSet>
        <FieldLegend variant="label">Options with descriptions</FieldLegend>
        <RadioGroup options={SERVICE_OPTIONS} defaultValue="standard" />
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">Horizontal</FieldLegend>
        <RadioGroup options={PERIOD_OPTIONS} orientation="horizontal" defaultValue="day" />
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">Cards</FieldLegend>
        <RadioGroup options={SERVICE_OPTIONS} variant="card" defaultValue="express" />
        <FieldDescription>Click anywhere on a card to select it.</FieldDescription>
      </FieldSet>
    </div>
  );
};
