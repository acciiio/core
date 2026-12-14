"use client";

import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";
import { LabTextareaAdornments } from "./lab-textarea-adornments";
import { LabTextareaForm } from "./lab-textarea-form";
import { LabTextareaSizing } from "./lab-textarea-sizing";
import { LabTextareaStates } from "./lab-textarea-states";

export const LabTextareaPage = () => {
  return (
    <LabPageLayout
      title="Textarea"
      description="Enter longer text such as notes or explanations across multiple lines."
    >
      <LabSection id="states" title="Basic states">
        <LabTextareaStates />
      </LabSection>
      <LabSection id="sizing" title="Height">
        <LabTextareaSizing />
      </LabSection>
      <LabSection
        id="adornments"
        title="Character count and toolbar"
        description="Both fields share the same notes."
      >
        <LabTextareaAdornments />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="Enter at least 10 characters for the cancellation reason."
      >
        <LabTextareaForm />
      </LabSection>
    </LabPageLayout>
  );
};
