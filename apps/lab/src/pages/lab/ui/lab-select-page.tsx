"use client";

import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";
import { LabSelectComparison } from "./lab-select-comparison";
import { LabSelectCustomOptions } from "./lab-select-custom-options";
import { LabSelectForm } from "./lab-select-form";
import { LabSelectStates } from "./lab-select-states";
import { LabSelectValueModes } from "./lab-select-value-modes";

export const LabSelectPage = () => {
  return (
    <LabPageLayout title="Select" description="Choose one item from a short list.">
      <LabSection id="states" title="Basic states">
        <LabSelectStates />
      </LabSection>
      <LabSection id="comparison" title="Compare with Autocomplete">
        <LabSelectComparison />
      </LabSection>
      <LabSection
        id="custom-options"
        title="Custom options"
        description="Customize each item with renderOption."
      >
        <LabSelectCustomOptions />
      </LabSection>
      <LabSection id="value-modes" title="Managing selection">
        <LabSelectValueModes />
      </LabSection>
      <LabSection id="form" title="React Hook Form + Zod" description="Select a status to save.">
        <LabSelectForm />
      </LabSection>
    </LabPageLayout>
  );
};
