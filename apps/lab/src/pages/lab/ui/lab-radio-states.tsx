import { FieldDescription, FieldError, FieldLegend, FieldSet } from "@acciiio/ui/field";
import { RadioGroup } from "@acciiio/ui/radio-group";

import { PAYMENT_OPTIONS, PERIOD_OPTIONS } from "../config/lab-radio-options";

export const LabRadioStates = () => {
  return (
    <div className="grid gap-8 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <FieldSet>
        <FieldLegend variant="label">With a default value</FieldLegend>
        <RadioGroup options={PERIOD_OPTIONS} defaultValue="week" />
        <FieldDescription>Clicking the selected item keeps it selected.</FieldDescription>
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">No selection</FieldLegend>
        <RadioGroup options={PERIOD_OPTIONS} />
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">Disabled option</FieldLegend>
        <RadioGroup options={PAYMENT_OPTIONS} defaultValue="prepaid" />
      </FieldSet>
      <FieldSet data-invalid>
        <FieldLegend variant="label">Error</FieldLegend>
        <RadioGroup options={PAYMENT_OPTIONS} aria-invalid />
        <FieldError>Select a payment method.</FieldError>
      </FieldSet>
      <FieldSet data-disabled>
        <FieldLegend variant="label">Disabled</FieldLegend>
        <RadioGroup options={PERIOD_OPTIONS} defaultValue="day" disabled />
      </FieldSet>
    </div>
  );
};
