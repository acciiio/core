"use client";

import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";
import { LabTimeForm } from "./lab-time-form";
import { LabTimeStates } from "./lab-time-states";
import { LabTimeValueModes } from "./lab-time-value-modes";

export const LabTimePage = () => {
  return (
    <LabPageLayout title="Time" description="Enter times in 24-hour format (HH:mm).">
      <LabSection id="states" title="Basic states">
        <LabTimeStates />
      </LabSection>
      <LabSection
        id="value-modes"
        title="Managing input values"
        description="930 becomes 09:30. Incomplete values stay as typed."
      >
        <LabTimeValueModes />
      </LabSection>
      <LabSection id="form" title="React Hook Form + Zod">
        <LabTimeForm />
      </LabSection>
    </LabPageLayout>
  );
};
