"use client";

import { LabPageLayout } from "./lab-page-layout";
import { LabSection } from "./lab-section";
import { LabToastPlayground } from "./lab-toast-playground";
import { LabToastRecipes } from "./lab-toast-recipes";
import { LabToastTypes } from "./lab-toast-types";

export const LabToastPage = () => {
  return (
    <LabPageLayout title="Toast" description="알림은 기본적으로 화면 상단에 표시됩니다.">
      <LabSection id="types" title="알림 종류">
        <LabToastTypes />
      </LabSection>
      <LabSection
        id="playground"
        title="알림 설정"
        description="여기서 바꾼 설정은 미리보기에만 적용됩니다."
      >
        <LabToastPlayground />
      </LabSection>
      <LabSection id="recipes" title="활용 예제">
        <LabToastRecipes />
      </LabSection>
    </LabPageLayout>
  );
};
