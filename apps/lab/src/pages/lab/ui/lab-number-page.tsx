"use client";

import { LabNumberForm } from "./lab-number-form";
import { LabNumberStates } from "./lab-number-states";
import { LabNumberValueModes } from "./lab-number-value-modes";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabNumberPage = () => {
  return (
    <LabPageLayout title="Number" description="수량이나 금액을 입력합니다. 빈 값은 null입니다.">
      <LabSection id="states" title="숫자 표시와 입력">
        <LabNumberStates />
      </LabSection>
      <LabSection id="value-modes" title="입력값 관리">
        <LabNumberValueModes />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="수량은 1 이상의 정수로 입력하세요."
      >
        <LabNumberForm />
      </LabSection>
    </LabPageLayout>
  );
};
