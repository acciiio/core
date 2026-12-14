"use client";

import { LabModalBasics } from "./lab-modal-basics";
import { LabModalCustom } from "./lab-modal-custom";
import { LabModalData } from "./lab-modal-data";
import { LabModalLive } from "./lab-modal-live";
import { LabModalPlayground } from "./lab-modal-playground";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabModalPage = () => {
  return (
    <LabPageLayout
      title="Modal"
      description="Use openModal() to open a dialog and await its result."
    >
      <LabSection id="basics" title="Alerts and confirmations">
        <LabModalBasics />
      </LabSection>
      <LabSection
        id="playground"
        title="Modal settings"
        description="Try different positions, widths and button layouts."
      >
        <LabModalPlayground />
      </LabSection>
      <LabSection
        id="data"
        title="Edit orders"
        description="Saving updates the list. Deleting an order requires confirmation."
      >
        <LabModalData />
      </LabSection>
      <LabSection id="live" title="Live search">
        <LabModalLive />
      </LabSection>
      <LabSection
        id="custom"
        title="Custom modal"
        description="This vehicle picker works without ModalLayout."
      >
        <LabModalCustom />
      </LabSection>
    </LabPageLayout>
  );
};
