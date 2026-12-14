"use client";

import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";
import { LabSwitchForm } from "./lab-switch-form";
import { LabSwitchLayouts } from "./lab-switch-layouts";
import { LabSwitchStates } from "./lab-switch-states";
import { LabSwitchValueModes } from "./lab-switch-value-modes";

export const LabSwitchPage = () => {
  return (
    <LabPageLayout title="Switch" description="Turn settings on or off.">
      <LabSection id="states" title="Basic states">
        <LabSwitchStates />
      </LabSection>
      <LabSection id="layouts" title="Layout">
        <LabSwitchLayouts />
      </LabSection>
      <LabSection id="value-modes" title="Managing values">
        <LabSwitchValueModes />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="Connect the switch to a form with checked and onCheckedChange."
      >
        <LabSwitchForm />
      </LabSection>
    </LabPageLayout>
  );
};
