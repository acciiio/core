import { Field, FieldLabel } from "@acciiio/ui/field";
import { Switch } from "@acciiio/ui/switch";

export const LabSwitchStates = () => {
  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field orientation="horizontal">
        <Switch id="sw-default" />
        <FieldLabel htmlFor="sw-default">Off</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Switch id="sw-checked" defaultChecked />
        <FieldLabel htmlFor="sw-checked">On</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Switch id="sw-small" size="sm" defaultChecked />
        <FieldLabel htmlFor="sw-small">Small switch</FieldLabel>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <Switch id="sw-disabled" disabled />
        <FieldLabel htmlFor="sw-disabled">Disabled</FieldLabel>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <Switch id="sw-disabled-checked" defaultChecked disabled />
        <FieldLabel htmlFor="sw-disabled-checked">Disabled (on)</FieldLabel>
      </Field>
    </div>
  );
};
