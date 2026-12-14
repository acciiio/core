import { Field, FieldDescription, FieldError, FieldLabel } from "@acciiio/ui/field";
import { Select } from "@acciiio/ui/select";

import { STATUS_OPTIONS } from "../config/lab-select-options";

export const LabSelectStates = () => {
  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field>
        <FieldLabel htmlFor="select-state-default">Default</FieldLabel>
        <Select id="select-state-default" options={STATUS_OPTIONS} />
      </Field>
      <Field>
        <FieldLabel htmlFor="select-state-description">Shipping status</FieldLabel>
        <Select
          id="select-state-description"
          options={STATUS_OPTIONS}
          placeholder="Select a status"
        />
        <FieldDescription>The current status of the order.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="select-state-required" required>
          Required
        </FieldLabel>
        <Select id="select-state-required" options={STATUS_OPTIONS} aria-required />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="select-state-invalid">Error</FieldLabel>
        <Select id="select-state-invalid" options={STATUS_OPTIONS} aria-invalid />
        <FieldError>Select a status.</FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor="select-state-clear">Clear</FieldLabel>
        <Select id="select-state-clear" options={STATUS_OPTIONS} defaultValue="received" />
        <FieldDescription>Backspace and Delete also clear the selection.</FieldDescription>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="select-state-disabled">Disabled</FieldLabel>
        <Select
          id="select-state-disabled"
          options={STATUS_OPTIONS}
          defaultValue="received"
          disabled
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="select-state-option-disabled">Disabled option</FieldLabel>
        <Select id="select-state-option-disabled" options={STATUS_OPTIONS} />
        <FieldDescription>The Canceled option is unavailable.</FieldDescription>
      </Field>
    </div>
  );
};
