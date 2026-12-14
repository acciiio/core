"use client";

import { LabDateForm } from "./lab-date-form";
import { LabDateStates } from "./lab-date-states";
import { LabDateValueModes } from "./lab-date-value-modes";
import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";

export const LabDatePage = () => {
  return (
    <LabPageLayout title="Date" description="날짜를 직접 입력하거나 달력에서 선택합니다.">
      <LabSection id="states" title="날짜와 기간">
        <LabDateStates />
      </LabSection>
      <LabSection
        id="value-modes"
        title="입력값 관리"
        description="유효한 날짜는 YYYY-MM-DD로 바뀌고, 나머지는 입력한 그대로 남습니다."
      >
        <LabDateValueModes />
      </LabSection>
      <LabSection
        id="form"
        title="React Hook Form + Zod"
        description="날짜 형식과 시작일·종료일 순서를 확인합니다."
      >
        <LabDateForm />
      </LabSection>
    </LabPageLayout>
  );
};
