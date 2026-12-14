"use client";

import { LabAutocompleteCustomOptions } from "./lab-autocomplete-custom-options";
import { LabAutocompleteForm } from "./lab-autocomplete-form";
import { LabAutocompleteMultiple } from "./lab-autocomplete-multiple";
import { LabAutocompleteStates } from "./lab-autocomplete-states";
import { LabAutocompleteValueModes } from "./lab-autocomplete-value-modes";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabAutocompletePage = () => {
  return (
    <LabPageLayout title="Autocomplete" description="Search for an item and select it.">
      <LabSection id="states" title="Basic states">
        <LabAutocompleteStates />
      </LabSection>
      <LabSection
        id="multiple"
        title="Multiple selection"
        description="With multiple enabled, selected items appear as chips."
      >
        <LabAutocompleteMultiple />
      </LabSection>
      <LabSection
        id="custom-options"
        title="Custom options"
        description="Search uses the label even when you customize the display."
      >
        <LabAutocompleteCustomOptions />
      </LabSection>
      <LabSection id="value-modes" title="Managing selection">
        <LabAutocompleteValueModes />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="Region and delivery regions are required."
      >
        <LabAutocompleteForm />
      </LabSection>
    </LabPageLayout>
  );
};
