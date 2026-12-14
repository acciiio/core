"use client";

import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";
import { LabTimeForm } from "./lab-time-form";
import { LabTimeStates } from "./lab-time-states";
import { LabTimeValueModes } from "./lab-time-value-modes";

export const LabTimePage = () => {
  return (
    <LabPageLayout title="Time" description="시간은 24시간제(HH:mm)로 입력합니다.">
      <LabSection id="states" title="기본 상태">
        <LabTimeStates />
      </LabSection>
      <LabSection
        id="value-modes"
        title="입력값 관리"
        description="930은 09:30으로 바뀝니다. 입력이 끝나지 않은 값은 그대로 남습니다."
      >
        <LabTimeValueModes />
      </LabSection>
      <LabSection id="form" title="React Hook Form + Zod">
        <LabTimeForm />
      </LabSection>
    </LabPageLayout>
  );
};
