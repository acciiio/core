"use client";

import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";
import { LabToastPlayground } from "./lab-toast-playground";
import { LabToastRecipes } from "./lab-toast-recipes";
import { LabToastTypes } from "./lab-toast-types";

export const LabToastPage = () => {
  return (
    <LabPageLayout
      title="Toast"
      description="Notifications appear at the top of the screen by default."
    >
      <LabSection id="types" title="Notification types">
        <LabToastTypes />
      </LabSection>
      <LabSection
        id="playground"
        title="Notification settings"
        description="These settings apply only to the preview."
      >
        <LabToastPlayground />
      </LabSection>
      <LabSection id="recipes" title="Examples">
        <LabToastRecipes />
      </LabSection>
    </LabPageLayout>
  );
};
