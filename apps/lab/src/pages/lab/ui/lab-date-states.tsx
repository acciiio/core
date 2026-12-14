import { DateInput, DateRangeInput } from "@acciiio/ui/date-input";
import { Field, FieldDescription, FieldError, FieldLabel } from "@acciiio/ui/field";

export const LabDateStates = () => {
  return (
    <div className="grid gap-6 @2xl/examples:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="date-default">Date</FieldLabel>
        <DateInput id="date-default" />
        <FieldDescription>Type 20261016 and press Tab to format it as 2026-10-16.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="date-range-default">Date range</FieldLabel>
        <DateRangeInput id="date-range-default" />
        <FieldDescription>Select the start date, then the end date.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="date-filled">Default value</FieldLabel>
        <DateInput id="date-filled" defaultValue="2026-10-16" />
      </Field>
      <Field>
        <FieldLabel htmlFor="date-range-filled">Default date range</FieldLabel>
        <DateRangeInput
          id="date-range-filled"
          defaultValue={{ from: "2026-10-01", to: "2026-10-31" }}
        />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="date-invalid">Error</FieldLabel>
        <DateInput id="date-invalid" defaultValue="2026-02-30" aria-invalid />
        <FieldError>February has no 30th day.</FieldError>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="date-range-invalid">Invalid date order</FieldLabel>
        <DateRangeInput
          id="date-range-invalid"
          defaultValue={{ from: "2026-10-31", to: "2026-10-01" }}
          aria-invalid
        />
        <FieldError>The end date cannot precede the start date.</FieldError>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="date-disabled">Disabled</FieldLabel>
        <DateInput id="date-disabled" defaultValue="2026-10-16" disabled />
      </Field>
      <Field>
        <FieldLabel htmlFor="date-range-readonly">Read-only</FieldLabel>
        <DateRangeInput
          id="date-range-readonly"
          defaultValue={{ from: "2026-10-01", to: "2026-10-31" }}
          readOnly
        />
      </Field>
    </div>
  );
};
