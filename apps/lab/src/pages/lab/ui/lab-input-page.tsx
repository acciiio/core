"use client";

import { LabInputAdornments } from "./lab-input-adornments";
import { LabInputForm } from "./lab-input-form";
import { LabInputLayout } from "./lab-input-layout";
import { LabInputStates } from "./lab-input-states";
import { LabInputValueModes } from "./lab-input-value-modes";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabInputPage = () => {
  return (
    <LabPageLayout
      title="Input"
      description="Enter a single line of text, such as a name or password."
    >
      <LabSection id="states" title="Basic states">
        <LabInputStates />
      </LabSection>
      <LabSection
        id="adornments"
        title="Symbols and buttons"
        description="Use InputGroup to add symbols or buttons on either side of the input."
      >
        <LabInputAdornments />
      </LabSection>
      <LabSection id="layout" title="Label and button alignment">
        <LabInputLayout />
      </LabSection>
      <LabSection
        id="value-modes"
        title="Managing input values"
        description="Pressing Enter during IME composition can duplicate characters."
      >
        <LabInputValueModes />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="Submit an empty form to focus the first invalid field."
      >
        <LabInputForm />
      </LabSection>
    </LabPageLayout>
  );
};
