"use client";

import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";
import { LabTextareaAdornments } from "./lab-textarea-adornments";
import { LabTextareaForm } from "./lab-textarea-form";
import { LabTextareaSizing } from "./lab-textarea-sizing";
import { LabTextareaStates } from "./lab-textarea-states";

export const LabTextareaPage = () => {
  return (
    <LabPageLayout title="Textarea" description="메모나 사유처럼 긴 내용을 여러 줄로 입력합니다.">
      <LabSection id="states" title="기본 상태">
        <LabTextareaStates />
      </LabSection>
      <LabSection id="sizing" title="높이">
        <LabTextareaSizing />
      </LabSection>
      <LabSection
        id="adornments"
        title="글자 수와 도구 모음"
        description="두 입력칸은 같은 메모를 공유합니다."
      >
        <LabTextareaAdornments />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="취소 사유는 10자 이상 입력하세요."
      >
        <LabTextareaForm />
      </LabSection>
    </LabPageLayout>
  );
};
