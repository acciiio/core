import { Checkbox } from "@acciiio/ui/checkbox";
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel } from "@acciiio/ui/field";

export const LabCheckboxSingle = () => {
  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field orientation="horizontal">
        <Checkbox id="cb-default" />
        <FieldLabel htmlFor="cb-default">Unchecked</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="cb-checked" defaultChecked />
        <FieldLabel htmlFor="cb-checked">Checked</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="cb-description" />
        <FieldContent>
          <FieldLabel htmlFor="cb-description">Save as default address</FieldLabel>
          <FieldDescription>Use this address for future orders.</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal" data-invalid>
        <Checkbox id="cb-invalid" aria-invalid />
        <FieldContent>
          <FieldLabel htmlFor="cb-invalid">Error</FieldLabel>
          <FieldError>You must agree to the terms.</FieldError>
        </FieldContent>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <Checkbox id="cb-disabled" disabled />
        <FieldLabel htmlFor="cb-disabled">Disabled</FieldLabel>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <Checkbox id="cb-disabled-checked" defaultChecked disabled />
        <FieldLabel htmlFor="cb-disabled-checked">Disabled (checked)</FieldLabel>
      </Field>
    </div>
  );
};
