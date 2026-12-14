"use client";

import { LabPageLayout } from "./lab-page-layout";
import { LabRadioComparison } from "./lab-radio-comparison";
import { LabRadioForm } from "./lab-radio-form";
import { LabRadioLayouts } from "./lab-radio-layouts";
import { LabRadioStates } from "./lab-radio-states";
import { LabRadioValueModes } from "./lab-radio-value-modes";
import { LabSection } from "./lab-section";

export const LabRadioGroupPage = () => {
  return (
    <LabPageLayout title="Radio Group" description="Compare all options and choose one.">
      <LabSection id="states" title="Basic states">
        <LabRadioStates />
      </LabSection>
      <LabSection id="layouts" title="Layout">
        <LabRadioLayouts />
      </LabSection>
      <LabSection id="comparison" title="Compare with Select">
        <LabRadioComparison />
      </LabSection>
      <LabSection id="value-modes" title="Managing selection">
        <LabRadioValueModes />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="Use the arrow keys to change the selection."
      >
        <LabRadioForm />
      </LabSection>
    </LabPageLayout>
  );
};
