import { Field, FieldLabel } from "@acciiio/ui/field";
import { Switch } from "@acciiio/ui/switch";

export const LabSwitchStates = () => {
  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field orientation="horizontal">
        <Switch id="sw-default" />
        <FieldLabel htmlFor="sw-default">꺼짐</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Switch id="sw-checked" defaultChecked />
        <FieldLabel htmlFor="sw-checked">켜짐</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Switch id="sw-small" size="sm" defaultChecked />
        <FieldLabel htmlFor="sw-small">작은 스위치</FieldLabel>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <Switch id="sw-disabled" disabled />
        <FieldLabel htmlFor="sw-disabled">비활성화</FieldLabel>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <Switch id="sw-disabled-checked" defaultChecked disabled />
        <FieldLabel htmlFor="sw-disabled-checked">비활성화 (켜짐)</FieldLabel>
      </Field>
    </div>
  );
};
