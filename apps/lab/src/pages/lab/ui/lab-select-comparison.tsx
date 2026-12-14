import { Autocomplete } from "@acciiio/ui/autocomplete";
import { Field, FieldDescription, FieldLabel } from "@acciiio/ui/field";
import { Select } from "@acciiio/ui/select";

import { CITY_OPTIONS } from "../config/lab-autocomplete-options";
import { STATUS_OPTIONS } from "../config/lab-select-options";

export const LabSelectComparison = () => {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="compare-select">Select</FieldLabel>
        <Select id="compare-select" options={STATUS_OPTIONS} defaultValue="received" />
        <FieldDescription>Works well for short lists.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="compare-autocomplete">Autocomplete</FieldLabel>
        <Autocomplete id="compare-autocomplete" options={CITY_OPTIONS} defaultValue="seoul" />
        <FieldDescription>Search helps you find items in longer lists.</FieldDescription>
      </Field>
    </div>
  );
};
