"use client";

import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";
import { LabSelectComparison } from "./lab-select-comparison";
import { LabSelectCustomOptions } from "./lab-select-custom-options";
import { LabSelectForm } from "./lab-select-form";
import { LabSelectStates } from "./lab-select-states";
import { LabSelectValueModes } from "./lab-select-value-modes";

export const LabSelectPage = () => {
  return (
    <LabPageLayout title="Select" description="짧은 목록에서 하나를 선택합니다.">
      <LabSection id="states" title="기본 상태">
        <LabSelectStates />
      </LabSection>
      <LabSection id="comparison" title="Autocomplete와 비교">
        <LabSelectComparison />
      </LabSection>
      <LabSection
        id="custom-options"
        title="목록 꾸미기"
        description="renderOption으로 각 항목의 모양을 바꿉니다."
      >
        <LabSelectCustomOptions />
      </LabSection>
      <LabSection id="value-modes" title="선택값 관리">
        <LabSelectValueModes />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="상태를 선택해야 저장할 수 있습니다."
      >
        <LabSelectForm />
      </LabSection>
    </LabPageLayout>
  );
};
