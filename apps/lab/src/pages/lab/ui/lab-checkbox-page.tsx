"use client";

import { LabCheckboxForm } from "./lab-checkbox-form";
import { LabCheckboxGroups } from "./lab-checkbox-groups";
import { LabCheckboxSingle } from "./lab-checkbox-single";
import { LabCheckboxValueModes } from "./lab-checkbox-value-modes";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabCheckboxPage = () => {
  return (
    <LabPageLayout title="Checkbox" description="하나씩 체크하거나 여러 항목을 함께 선택합니다.">
      <LabSection id="single" title="체크박스" description="라벨을 눌러도 체크됩니다.">
        <LabCheckboxSingle />
      </LabSection>
      <LabSection id="groups" title="체크박스 그룹">
        <LabCheckboxGroups />
      </LabSection>
      <LabSection
        id="value-modes"
        title="선택값 관리"
        description="단일 체크박스는 boolean, 그룹은 string[]을 사용합니다."
      >
        <LabCheckboxValueModes />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="알림 수단을 하나 이상 고르고 약관에 동의하세요."
      >
        <LabCheckboxForm />
      </LabSection>
    </LabPageLayout>
  );
};
