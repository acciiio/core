import { Field, FieldDescription, FieldError, FieldLabel } from "@acciiio/ui/field";
import { TimeInput, TimeRangeInput } from "@acciiio/ui/time-input";

export const LabTimeStates = () => {
  return (
    <div className="grid gap-6 @2xl/examples:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="time-default">Time</FieldLabel>
        <TimeInput id="time-default" />
        <FieldDescription>Enter 1430 or 14.30 to get 14:30.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="time-range-default">Time range</FieldLabel>
        <TimeRangeInput id="time-range-default" />
        <FieldDescription>Choose the start and end times separately.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="time-filled">Default value</FieldLabel>
        <TimeInput id="time-filled" defaultValue="14:30" />
      </Field>
      <Field>
        <FieldLabel htmlFor="time-step">30-minute intervals</FieldLabel>
        <TimeInput id="time-step" step={30} defaultValue="09:00" />
        <FieldDescription>Set step to 30 for choices on the hour and half hour.</FieldDescription>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="time-invalid">Error</FieldLabel>
        <TimeInput id="time-invalid" defaultValue="25:00" aria-invalid />
        <FieldError>Enter a time from 00:00 to 23:59.</FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor="time-range-filled">Default time range</FieldLabel>
        <TimeRangeInput id="time-range-filled" defaultValue={{ from: "09:00", to: "18:00" }} />
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="time-disabled">Disabled</FieldLabel>
        <TimeInput id="time-disabled" defaultValue="14:30" disabled />
      </Field>
      <Field>
        <FieldLabel htmlFor="time-range-readonly">Read-only</FieldLabel>
        <TimeRangeInput
          id="time-range-readonly"
          defaultValue={{ from: "22:00", to: "06:00" }}
          readOnly
        />
      </Field>
    </div>
  );
};
