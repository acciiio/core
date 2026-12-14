"use client";

import { LabNumberForm } from "./lab-number-form";
import { LabNumberStates } from "./lab-number-states";
import { LabNumberValueModes } from "./lab-number-value-modes";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabNumberPage = () => {
  return (
    <LabPageLayout title="Number" description="Enter a quantity or amount. Empty values are null.">
      <LabSection id="states" title="Number display and input">
        <LabNumberStates />
      </LabSection>
      <LabSection id="value-modes" title="Managing input values">
        <LabNumberValueModes />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="Enter a whole number of at least 1."
      >
        <LabNumberForm />
      </LabSection>
    </LabPageLayout>
  );
};
