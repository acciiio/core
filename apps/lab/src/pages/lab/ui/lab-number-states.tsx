import { Field, FieldDescription, FieldError, FieldLabel } from "@acciiio/ui/field";
import { NumberInput } from "@acciiio/ui/number-input";

export const LabNumberStates = () => {
  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field>
        <FieldLabel htmlFor="num-default">Default</FieldLabel>
        <NumberInput id="num-default" placeholder="Number input" />
        <FieldDescription>Use ↑ or ↓ to change by 1. Hold Shift to change by 10.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="num-suffix">Weight unit</FieldLabel>
        <NumberInput id="num-suffix" suffix="kg" defaultValue={1250} />
      </Field>
      <Field>
        <FieldLabel htmlFor="num-prefix">Currency symbol</FieldLabel>
        <NumberInput id="num-prefix" prefix="₩" defaultValue={35000} />
      </Field>
      <Field>
        <FieldLabel htmlFor="num-stepper">Step buttons</FieldLabel>
        <NumberInput
          id="num-stepper"
          showStepper
          min={0}
          max={10}
          defaultValue={1}
          suffix="units"
        />
        <FieldDescription>Choose a value from 0 to 10.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="num-unformatted">Year</FieldLabel>
        <NumberInput id="num-unformatted" formatted={false} defaultValue={2026} suffix="year" />
        <FieldDescription>Turn off formatted to hide thousands separators.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="num-decimal">Decimals</FieldLabel>
        <NumberInput
          id="num-decimal"
          format={{ minimumFractionDigits: 1, maximumFractionDigits: 2 }}
          step={0.1}
          defaultValue={36.5}
          suffix="℃"
        />
        <FieldDescription>Show one or two decimal places.</FieldDescription>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="num-invalid">Error</FieldLabel>
        <NumberInput id="num-invalid" defaultValue={0} suffix="units" aria-invalid />
        <FieldError>Enter at least 1.</FieldError>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="num-disabled">Disabled</FieldLabel>
        <NumberInput id="num-disabled" defaultValue={500} suffix="kg" showStepper disabled />
      </Field>
      <Field>
        <FieldLabel htmlFor="num-readonly">Read-only</FieldLabel>
        <NumberInput id="num-readonly" defaultValue={1234567} prefix="₩" readOnly />
      </Field>
    </div>
  );
};
