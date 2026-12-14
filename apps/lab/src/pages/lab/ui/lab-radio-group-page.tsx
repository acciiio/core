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
    <LabPageLayout title="Radio Group" description="여러 항목을 한눈에 비교하고 하나만 선택합니다.">
      <LabSection id="states" title="기본 상태">
        <LabRadioStates />
      </LabSection>
      <LabSection id="layouts" title="배치">
        <LabRadioLayouts />
      </LabSection>
      <LabSection id="comparison" title="Select와 비교">
        <LabRadioComparison />
      </LabSection>
      <LabSection id="value-modes" title="선택값 관리">
        <LabRadioValueModes />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="방향키로 선택을 바꿀 수 있습니다."
      >
        <LabRadioForm />
      </LabSection>
    </LabPageLayout>
  );
};
