"use client";

import { LabInputAdornments } from "./lab-input-adornments";
import { LabInputForm } from "./lab-input-form";
import { LabInputLayout } from "./lab-input-layout";
import { LabInputStates } from "./lab-input-states";
import { LabInputValueModes } from "./lab-input-value-modes";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabInputPage = () => {
  return (
    <LabPageLayout title="Input" description="이름이나 비밀번호를 한 줄로 입력합니다.">
      <LabSection id="states" title="기본 상태">
        <LabInputStates />
      </LabSection>
      <LabSection
        id="adornments"
        title="기호와 버튼"
        description="InputGroup으로 입력칸 앞뒤에 기호나 버튼을 붙일 수 있습니다."
      >
        <LabInputAdornments />
      </LabSection>
      <LabSection id="layout" title="라벨과 버튼 정렬">
        <LabInputLayout />
      </LabSection>
      <LabSection
        id="value-modes"
        title="입력값 관리"
        description="한글 조합 중 Enter를 누르면 글자가 중복될 수 있습니다."
      >
        <LabInputValueModes />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="빈 폼을 저장하면 첫 번째 오류 항목으로 이동합니다."
      >
        <LabInputForm />
      </LabSection>
    </LabPageLayout>
  );
};
