"use client";

import { LabDateForm } from "./lab-date-form";
import { LabDateStates } from "./lab-date-states";
import { LabDateValueModes } from "./lab-date-value-modes";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabDatePage = () => {
  return (
    <LabPageLayout title="Date" description="Enter a date or choose one from the calendar.">
      <LabSection id="states" title="Dates and ranges">
        <LabDateStates />
      </LabSection>
      <LabSection
        id="value-modes"
        title="Managing input values"
        description="Valid dates use YYYY-MM-DD. Other input stays as typed."
      >
        <LabDateValueModes />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="Validate the date format and check that the end date follows or matches the start date."
      >
        <LabDateForm />
      </LabSection>
    </LabPageLayout>
  );
};
