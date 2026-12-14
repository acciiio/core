import { Autocomplete } from "@acciiio/ui/autocomplete";
import { Field, FieldDescription, FieldError, FieldLabel } from "@acciiio/ui/field";

import { CITY_OPTIONS } from "../config/lab-autocomplete-options";

export const LabAutocompleteStates = () => {
  return (
    <div className="grid gap-6 @xl/examples:grid-cols-2 @4xl/examples:grid-cols-3">
      <Field>
        <FieldLabel htmlFor="ac-state-default">Default</FieldLabel>
        <Autocomplete id="ac-state-default" options={CITY_OPTIONS} />
      </Field>
      <Field>
        <FieldLabel htmlFor="ac-state-description">Search regions</FieldLabel>
        <Autocomplete
          id="ac-state-description"
          options={CITY_OPTIONS}
          placeholder="Select a region"
          searchPlaceholder="Search by region name"
        />
        <FieldDescription>Search by city or province.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="ac-state-required" required>
          Required
        </FieldLabel>
        <Autocomplete id="ac-state-required" options={CITY_OPTIONS} aria-required />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="ac-state-invalid">Error</FieldLabel>
        <Autocomplete id="ac-state-invalid" options={CITY_OPTIONS} aria-invalid />
        <FieldError>Select a region.</FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor="ac-state-clear">Clear</FieldLabel>
        <Autocomplete id="ac-state-clear" options={CITY_OPTIONS} defaultValue="seoul" />
        <FieldDescription>Backspace and Delete also clear the selection.</FieldDescription>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="ac-state-disabled">Disabled</FieldLabel>
        <Autocomplete id="ac-state-disabled" options={CITY_OPTIONS} defaultValue="seoul" disabled />
      </Field>
      <Field>
        <FieldLabel htmlFor="ac-state-option-disabled">Disabled option</FieldLabel>
        <Autocomplete id="ac-state-option-disabled" options={CITY_OPTIONS} />
        <FieldDescription>Jeju is unavailable.</FieldDescription>
      </Field>
    </div>
  );
};
