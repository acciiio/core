"use client";

import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";
import { LabSwitchForm } from "./lab-switch-form";
import { LabSwitchLayouts } from "./lab-switch-layouts";
import { LabSwitchStates } from "./lab-switch-states";
import { LabSwitchValueModes } from "./lab-switch-value-modes";

export const LabSwitchPage = () => {
  return (
    <LabPageLayout title="Switch" description="설정을 켜거나 끌 때 씁니다.">
      <LabSection id="states" title="기본 상태">
        <LabSwitchStates />
      </LabSection>
      <LabSection id="layouts" title="배치">
        <LabSwitchLayouts />
      </LabSection>
      <LabSection id="value-modes" title="값 관리">
        <LabSwitchValueModes />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="checked와 onCheckedChange로 폼에 연결합니다."
      >
        <LabSwitchForm />
      </LabSection>
    </LabPageLayout>
  );
};
