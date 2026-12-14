import { CheckboxGroup } from "@acciiio/ui/checkbox-group";
import { FieldDescription, FieldLegend, FieldSet } from "@acciiio/ui/field";

import { CARGO_OPTIONS, CHANNEL_OPTIONS } from "../config/lab-checkbox-options";

export const LabCheckboxGroups = () => {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <FieldSet>
        <FieldLegend variant="label">Options with descriptions</FieldLegend>
        <CheckboxGroup options={CHANNEL_OPTIONS} defaultValue={["sms"]} />
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">Horizontal</FieldLegend>
        <CheckboxGroup options={CARGO_OPTIONS} orientation="horizontal" />
        <FieldDescription>Items wrap when space is limited.</FieldDescription>
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">Select all</FieldLegend>
        <CheckboxGroup options={CARGO_OPTIONS} showSelectAll defaultValue={["general", "frozen"]} />
        <FieldDescription>A minus sign indicates a partial selection.</FieldDescription>
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">Cards</FieldLegend>
        <CheckboxGroup options={CHANNEL_OPTIONS} variant="card" defaultValue={["email"]} />
        <FieldDescription>Click anywhere on a card to select it.</FieldDescription>
      </FieldSet>
    </div>
  );
};
