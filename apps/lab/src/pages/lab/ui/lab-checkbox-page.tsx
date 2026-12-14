"use client";

import { LabCheckboxForm } from "./lab-checkbox-form";
import { LabCheckboxGroups } from "./lab-checkbox-groups";
import { LabCheckboxSingle } from "./lab-checkbox-single";
import { LabCheckboxValueModes } from "./lab-checkbox-value-modes";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabCheckboxPage = () => {
  return (
    <LabPageLayout title="Checkbox" description="Check one box or select multiple items.">
      <LabSection
        id="single"
        title="Single checkbox"
        description="Clicking the label also toggles the checkbox."
      >
        <LabCheckboxSingle />
      </LabSection>
      <LabSection id="groups" title="Checkbox groups">
        <LabCheckboxGroups />
      </LabSection>
      <LabSection
        id="value-modes"
        title="Managing selection"
        description="A single checkbox uses a boolean. A group uses a string array."
      >
        <LabCheckboxValueModes />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="Choose at least one notification method and agree to the terms."
      >
        <LabCheckboxForm />
      </LabSection>
    </LabPageLayout>
  );
};
